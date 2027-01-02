import { createHash, randomUUID } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { PNG } from 'pngjs';

import { nextReview } from './review.mjs';

export const json = (file) => JSON.parse(readFileSync(file, 'utf8'));
export const filename = 'stageby-review.json';

export function diff(oldBuffer, newBuffer) {
  if (oldBuffer.equals(newBuffer)) return;

  const [left, right] = [oldBuffer, newBuffer].map((buffer) => PNG.sync.read(buffer));
  const width = Math.max(left.width, right.width);
  const height = Math.max(left.height, right.height);

  const commonWidth = Math.min(left.width, right.width);
  const commonHeight = Math.min(left.height, right.height);
  let changed = width * height - commonWidth * commonHeight;
  let visible = changed > 0;

  // При изменении высоты считаем добавленную часть один раз, остальное сравниваем построчно.
  for (let y = 0; y < commonHeight; y++) {
    for (let x = 0; x < commonWidth; x++) {
      const a = (y * left.width + x) * 4,
        b = (y * right.width + x) * 4;

      if (left.data.readUInt32LE(a) === right.data.readUInt32LE(b)) continue;

      changed++;

      // Игнорируем пары, где есть только слабые различия сглаживания.
      if (!visible) visible = left.data.subarray(a, a + 4).some((value, i) => Math.abs(value - right.data[b + i]) > 8);
    }
  }

  if (!visible) return;

  return {
    p: (changed * 100) / (width * height),
    s: [left, right].map((img) => [img.width, img.height]),
    w: width,
    png: [oldBuffer.toString('base64'), newBuffer.toString('base64')],
  };
}

function inline(value) {
  return JSON.stringify(value).replaceAll('<', '\\u003c');
}

function buildPairs(base, before, after) {
  const reference = json(join(before, 'manifest.json'));
  const candidate = json(join(after, 'manifest.json'));

  if (reference.browser !== candidate.browser || JSON.stringify(reference.widths) !== JSON.stringify(candidate.widths))
    throw Error('Проверьте версию Chromium и разрешения.');

  if (base !== reference.base || candidate.base || !reference.files.length)
    throw Error('Проверьте источник снимков До и После');

  const pairs = {};

  for (const file of new Set([...reference.files, ...candidate.files])) {
    if (!/^(light|dark)\/(390|768|1024|1440)\/[\w-]+\.png$/.test(file)) throw Error(file);
    if (!reference.files.includes(file) || !candidate.files.includes(file)) throw Error(`Отсутствует пара ${file}`);

    const pair = diff(readFileSync(join(before, file)), readFileSync(join(after, file)));
    if (pair) pairs[file] = pair;
  }

  return { pairs, manifest: reference };
}

// Оценка относится к обоим PNG. Имя экрана при исправлениях остаётся прежним.
function pairHashes(pairs) {
  return Object.fromEntries(
    Object.entries(pairs).map(([file, pair]) => [
      file,
      createHash('sha256').update(pair.png[0]).update('|').update(pair.png[1]).digest('hex'),
    ]),
  );
}

export function compare(root, base, before, after, prior) {
  const { pairs, manifest } = buildPairs(base, before, after);
  const review = nextReview(prior?.approvedAt ? null : prior, base, pairHashes(pairs));
  review.widths = manifest.widths;
  review.browser = manifest.browser;
  review.startedAt = manifest.startedAt;
  review.total = manifest.files.length;

  publishReport(root, review, pairs, prior);
  console.log(`Сравнено ${manifest.files.length} пар. Изменились ${review.files.length}. База ${base}`);

  return review;
}

function publishReport(root, review, pairs, prior) {
  const { base } = review;
  const template = (name) => readFileSync(join(import.meta.dirname, name), 'utf8');

  // В страницу включаем только прошлый раунд. Вся история хранится в JSON рядом с отчётом.
  const metadata = { ...review, previous: review.previous.filter((row) => row.round === review.round - 1) };
  const scripts = [
    `<script id="images" type="application/json">${JSON.stringify(pairs)}</script>`,
    `<script id="initial" type="application/json">${inline(metadata)}</script>`,
    `<script>${template('client.js')}</script>`,
  ];

  // Подставляем содержимое через функции, чтобы последовательности $ в коде не меняли подстановку.
  const html = template('report.html')
    .replace('<!-- styles -->', () => `<style>${template('report.css')}</style>`)
    .replace('{{base}}', base.slice(0, 8))
    .replace('<!-- scripts -->', () => scripts.join('\n'));

  mkdirSync(root, { recursive: true });

  const target = join(root, filename);

  // Пока создаётся HTML, пользователь может сохранить новую оценку. Сверяем её перед публикацией.
  const temp = join(root, randomUUID());
  const current = existsSync(target) ? json(target) : null;

  if (JSON.stringify(current) !== JSON.stringify(prior))
    throw Error('Оценки изменились во время съёмки. Повторите сравнение.');

  writeFileSync(temp, html);
  renameSync(temp, join(root, 'index.html'));

  writeFileSync(`${target}.tmp`, `${JSON.stringify(review, null, 2)}\n`);
  renameSync(`${target}.tmp`, target);

  writeFileSync(
    join(root, 'Сравнение.cmd'),
    '@echo off\r\ncd /d "%~dp0"\r\nnode "..\\..\\..\\..\\web\\scripts\\visual\\cli.mjs" serve\r\n',
  );
}
