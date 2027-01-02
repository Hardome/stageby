import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import * as p from 'node:path';
import { chromium } from 'playwright';
import { build, preview } from 'vite';

import { web } from './baseline.mjs';
import { foreman, manager, responses } from './fixtures.ts';

// Один идентификатор сценария связывает URL, имя PNG и запись рецензента.
const paths = {
  login: '/login',
  'login-invalid': '/login',
  reset: '/password-reset',
  dashboard: '/',
  users: '/users',
  'users-new': '/users/new',
  'users-edit': '/users/2/edit',
  'users-password': '/users/2/password',
  project: '/projects/1',
  'project-new': '/projects/new',
  'project-edit': '/projects/1/edit',
  'project-selection': '/projects/1/edit',
  'project-stage': '/projects/1/edit?stageId=1',
  'my-stages': '/my-stages',
  'not-found': '/missing',
  catalog: '/design-system',
};

for (const role of ['manager', 'foreman']) {
  for (const t of ['work', 'materials', 'checklist']) paths[`${role}-${t}`] = `/stages/1?tab=${t}`;
  paths[`${role}-photos`] = '/stages/1/checklist/1/photos';
}

function checkRoutes(root) {
  const routes = readFileSync(p.join(root, 'src/generated/routes/route-tree.gen.ts'), 'utf8')
    .split('interface FileRoutesByTo {')[1]
    .split('}')[0];

  for (const [, route] of routes.matchAll(/'([^']+)':/g)) {
    const pattern = new RegExp(`^${route.replace(/\$\w+/g, '[0-9]+')}$`);

    if (!Object.values(paths).some((path) => pattern.test(path.split('?')[0])))
      throw Error(`Добавьте сценарий для ${route}`);
  }
}

// Тестовая иллюстрация площадки загружается из памяти, без S3.
const photo = [
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">',
  '<path fill="#bed6df" d="M0 0h640v400H0z"/>',
  '<path fill="#63735b" d="M0 200h640v200H0z"/>',
  '<path fill="#bcb7aa" d="M40 266l216-80 340 66-227 104z"/>',
  '<path fill="#797974" d="M40 266l329 90 227-104v24L369 380 40 290z"/>',
  '</svg>',
].join('');

async function mockApi(page, origin, id, fail) {
  const guest = ['login', 'login-invalid', 'reset', 'not-found'].includes(id);
  const user = guest
    ? { error: 'Unauthorized', code: 'unauthenticated', message: 'Войдите в систему' }
    : id === 'my-stages' || id.startsWith('foreman')
      ? foreman
      : manager;

  function rejectRequest(route) {
    fail.push([id, route.request().method(), new URL(route.request().url()).pathname]);
    return route.abort();
  }

  page.setDefaultTimeout(15000);
  page.on('pageerror', (err) => fail.push([id, err.message]));

  // В контракте денежные суммы в копейках. В тестовых данных суммы помещаются в безопасный диапазон JSON.
  const serialize = (value) => JSON.stringify(value, (_, part) => (typeof part === 'bigint' ? Number(part) : part));
  const apiOrigin = new URL(origin).origin;
  const mocks = new Map(
    Object.entries(responses).map(([endpoint, body]) => [
      endpoint,
      { contentType: 'application/json', body: serialize(body) },
    ]),
  );

  mocks.set('/auth/me', { status: guest ? 401 : 200, json: user });
  mocks.set('/files/1/content', { json: { downloadUrl: `${origin}api/photo.svg`, expiresAt: '2026-06-18T09:30:00Z' } });
  mocks.set('/photo.svg', { contentType: 'image/svg+xml', body: photo });

  // Внешние запросы и неизвестные методы прерывают прогон. Все ответы локальны.
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url());
    const endpoint = url.pathname.slice('/api'.length);

    if (url.origin !== apiOrigin) return rejectRequest(route);
    if (!url.pathname.startsWith('/api/')) return route.continue();
    if (route.request().method() !== 'GET' || !mocks.has(endpoint)) return rejectRequest(route);

    return route.fulfill(mocks.get(endpoint));
  });
}

async function openPage(page, id, path, theme, origin) {
  await page.clock.setFixedTime(new Date('2026-06-18T08:30:00Z'));
  await page.addInitScript((t) => localStorage.setItem('stageby.theme', t), theme);

  // cspell:ignore networkidle
  await page.goto(new URL(path, origin).href, { waitUntil: 'networkidle', timeout: 30000 });
  await page.evaluate(async () => {
    // Playwright выполняет этот код в браузере.
    await globalThis.document.fonts.ready;
    await Promise.all(
      [...globalThis.document.images].map((img) => {
        img.loading = 'eager';
        return img.decode();
      }),
    );
  });

  if ((await page.locator('html').evaluate((el) => el.classList.contains('dark'))) !== (theme === 'dark'))
    throw Error('Ошибка темы');

  if (id.includes('-') && path.includes('?tab='))
    await page
      .getByRole('tab', {
        selected: true,
        name: { work: 'Оплата работ', materials: 'Материалы', checklist: 'Чек-лист' }[path.split('=')[1]],
      })
      .waitFor();

  if (id !== 'catalog')
    await page.locator('[aria-busy=true]:visible,[data-slot=skeleton]:visible').first().waitFor({ state: 'hidden' });

  const content = await page.locator('body').innerText();

  if (
    new URL(page.url()).pathname !== path.split('?')[0] ||
    !content.trim() ||
    (id !== 'catalog' && /Не удалось|Что-то пошло|Ошибка загрузки|Something went wrong/.test(content))
  )
    throw Error(content.slice(-165));

  if (id === 'login-invalid') {
    await page.locator('form button[type=submit],form button:not([type])').last().click();
    await page.locator('[aria-invalid=true]').first().waitFor();
  }

  if (id === 'project-selection') await page.getByRole('button', { name: '2. Выбор этапов' }).click();
}

async function capture(browser, origin, out, [id, path, theme, width]) {
  const folder = `${theme}/${width}/`;
  const page = await browser.newPage({
    viewport: { width, height: { 390: 844, 768: 1024, 1024: 768, 1440: 900 }[width] },
    deviceScaleFactor: 1,
    locale: 'ru-RU',
    timezoneId: 'Asia/Yekaterinburg',
    reducedMotion: 'reduce',
    serviceWorkers: 'block',
  });

  const fail = [];
  const runs = [];

  try {
    await mockApi(page, origin, id, fail);

    // Длинный каталог делим по секциям. Для всплывающих окон важна граница видимой области.
    async function save(key, locator) {
      const opts = { animations: 'disabled', caret: 'hide' };
      const file = `${folder + key}.png`;
      const pair = locator
        ? await locator.screenshot(opts)
        : await page.screenshot({ ...opts, fullPage: !key.startsWith('overlay-') });

      mkdirSync(p.join(out, folder), { recursive: true });
      writeFileSync(p.join(out, file), pair);
      runs.push(file);
    }

    await openPage(page, id, path, theme, origin);

    if (id !== 'catalog') await save(id);
    else {
      await save(id, page.locator('#overview'));

      for (const section of await page.locator('[data-catalog-section]:not(#overview)').all())
        await save(`catalog-${await section.getAttribute('id')}`, section);

      for (const [name, target, popup] of [
        ['dialog', '#dialog button', 'dialog'],
        ['select', '#select [role=combobox]', 'listbox'],
      ]) {
        await page.locator(target).first().click();
        await page.getByRole(popup).first().waitFor();
        await save(`overlay-${name}`);
        await page.keyboard.press('Escape');
      }
    }

    if (fail.length) throw Error(JSON.stringify(fail));

    return runs;
  } finally {
    await page.close();
  }
}

export async function shoot(out, widths, root = web) {
  // Генератор маршрутов ищет конфигурацию относительно рабочего каталога.
  const original = process.cwd();
  process.chdir(root);

  const dist = mkdtempSync(p.join(p.dirname(out), 'build-'));
  let browser, server;

  try {
    // Режим разработки включает каталог, а панели отладки перекрывают часть страницы.
    await build({
      root,
      configFile: p.join(root, 'vite.config.ts'),
      logLevel: 'error',
      define: { 'import.meta.env.DEV': 'true' },
      build: { outDir: dist, minify: false },
      plugins: [
        {
          name: 'hide-panels',
          enforce: 'pre',
          transform(code, id) {
            if (id.includes('react-query-provider.tsx') || id.includes('tanstack-router-devtools.tsx'))
              return code.replaceAll('import.meta.env.DEV', 'false');
          },
        },
      ],
    });

    server = await preview({
      root,
      configFile: false,
      build: { outDir: dist },
      preview: { host: '127.0.0.1', port: 0 },
    });

    checkRoutes(root);

    const origin = server.resolvedUrls.local[0];
    browser = await chromium.launch();

    const jobs = widths.flatMap((w) =>
      ['light', 'dark'].flatMap((t) => Object.entries(paths).map(([id, path]) => [id, path, t, w])),
    );
    const files = [];
    const errors = [];

    await Promise.all(
      Array.from({ length: 3 }, async () => {
        while (jobs.length) {
          const job = jobs.shift();

          try {
            files.push(...(await capture(browser, origin, out, job)));
          } catch (error) {
            errors.push([job.join(' '), error.message]);
            console.error(job, error.message);
          }
        }
      }),
    );

    if (errors.length || !files.length || new Set(files).size !== files.length)
      throw Error(`Проверьте сценарии. Число ошибок: ${errors.length}`);

    // Манифест отмечает завершённую съёмку. Частичный набор не публикуем.
    const result = { widths, browser: browser.version(), files: files.sort() };

    writeFileSync(p.join(out, 'manifest.json'), JSON.stringify(result, null, 2));

    return result;
  } finally {
    await browser?.close();
    await server?.close();

    process.chdir(original);

    rmSync(dist, { recursive: true, force: true });
  }
}
