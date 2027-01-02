import { existsSync, mkdirSync, mkdtempSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { checkout, comparison, output, resolveBase, web } from './baseline.mjs';
import { shoot } from './capture.mjs';
import { compare, filename, json } from './report.mjs';
import { approve, status } from './review.mjs';
import { serve } from './server.mjs';

const [command, ...args] = process.argv.slice(2);
const reference = join(output, 'main');
const report = join(comparison, filename);
const readReview = () => (existsSync(report) ? json(report) : null);
const lock = join(output, 'publishing');
const widths = args.includes('--full') ? [390, 768, 1024, 1440] : [390, 1440];

function publish(fn) {
  writeFileSync(lock, String(process.pid), { flag: 'wx' });

  try {
    return fn();
  } finally {
    rmSync(lock);
  }
}

async function before() {
  if (existsSync(reference)) throw Error('База уже закреплена. Запустите pnpm visual after.');

  const previous = readReview();
  if (previous && !previous.approvedAt) throw Error('Сначала завершите текущую проверку.');

  // Только первый запуск разрешает имя ветки. Все раунды используют этот коммит и эти же PNG.
  const base = resolveBase('main');
  const tmp = join(web, 'tmp');
  mkdirSync(tmp, { recursive: true });

  const source = mkdtempSync(join(tmp, 'visual-'));
  const dir = mkdtempSync(join(output, 'baseline-'));

  try {
    const manifest = await shoot(dir, widths, checkout(source, base));
    writeFileSync(
      join(dir, 'manifest.json'),
      JSON.stringify({ ...manifest, base, startedAt: new Date().toISOString() }, null, 2),
    );
    renameSync(dir, reference);
    console.log('До: main', base, manifest.files.length, 'PNG');
  } finally {
    rmSync(source, { recursive: true, force: true });
    rmSync(dir, { recursive: true, force: true });
  }
}

// Кандидат живёт до публикации. Этот каталог никогда не становится источником снимков «До».
async function after() {
  const { base, widths: dimensions, startedAt } = json(join(reference, 'manifest.json'));
  if (!base || resolveBase(base) !== base) throw Error('Не удалось проверить SHA базы');

  const review = readReview();
  if (review?.approvedAt && review.base === base && review.startedAt === startedAt)
    throw Error('Проверка уже принята.');

  const dir = mkdtempSync(join(output, 'candidate-'));

  try {
    await shoot(dir, dimensions);
    publish(() => compare(comparison, base, reference, dir, review));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function summary() {
  const review = json(report);
  const result = status(review);

  console.log('main', review.base, 'Раунд', review.round, review.approvedAt ?? 'Идёт проверка');
  console.log(
    'Всего',
    review.files.length,
    'Одобрено',
    result.accepted,
    'Без оценки',
    result.pending,
    'Исправить',
    result.fixes.length,
  );

  for (const row of review.records)
    if (row.decision === 'fix' || row.comment.trim()) console.log(row.file, row.decision, JSON.stringify(row.comment));
}

async function run() {
  mkdirSync(output, { recursive: true });

  if (args.length && (!['before', 'compare'].includes(command) || args.some((arg) => arg !== '--full')))
    throw Error('Опция --full доступна при создании базы.');

  switch (command) {
    case 'before':
      return before();
    case 'compare':
      if (!existsSync(reference)) await before();

      return after();
    case 'after':
      return after();
    case 'serve':
      return serve();
    case 'status':
      return summary();
    case 'approve':
      publish(() => {
        const review = approve(json(report));

        if (json(join(reference, 'manifest.json')).base !== review.base) throw Error('Проверьте базу отчёта.');

        writeFileSync(`${report}.tmp`, `${JSON.stringify(review, null, 2)}\n`);
        renameSync(`${report}.tmp`, report);
        rmSync(reference, { recursive: true });
      });
      return summary();
    default:
      throw Error('pnpm visual before [--full] | after | compare [--full] | serve | status | approve');
  }
}

run().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
