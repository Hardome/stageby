import assert from 'node:assert/strict';
import { it } from 'node:test';
import { PNG } from 'pngjs';

import { diff } from './report.mjs';
import { approve, nextReview, status, validRecords } from './review.mjs';

const file = 'dark/1440/catalog-field.png';
const other = 'light/390/catalog-input.png';

function image(width, color) {
  const png = new PNG({ width, height: 1 });
  png.data.fill(color);
  return PNG.sync.write(png);
}

it('отчёт отбрасывает одинаковые пары и учитывает изменение размеров', () => {
  const original = image(2, 255);

  assert.equal(diff(original, original), undefined);
  assert.equal(diff(original, image(2, 253)), undefined);
  assert.equal(diff(original, image(1, 255)).p, 50);
  assert.equal(diff(original, image(2, 0)).p, 100);
});

it('коммит main закреплён до согласования', () => {
  const first = nextReview(null, 'main-1', { [file]: 'original' });

  assert.throws(() => nextReview(first, 'main-2', {}), /коммит/);
  assert.throws(() => approve(first), /без оценки/);
});

it('переносит оценки только пар с теми же снимками и хранит прошлое замечание', () => {
  const first = nextReview(null, 'main-1', { [file]: 'original', [other]: 'unchanged' });
  const accepted = { file: other, decision: 'ok', comment: '' };

  first.records = [accepted, { file, decision: 'fix', comment: 'Вернуть обводку' }];

  const second = nextReview(first, first.base, { [file]: 'changed', [other]: 'unchanged' });

  assert.deepEqual(second.records, [accepted]);
  assert.equal(second.previous[1].comment, 'Вернуть обводку');
  assert.equal(status(second).pending, 1);
  assert.throws(() => approve(second));

  second.records.push({ file, decision: 'ok', comment: '' });
  assert.ok(approve(second).approvedAt);
});

it('замечания без галочки и отметки без текста требуют проверки', () => {
  const review = nextReview(null, 'main', { [file]: 'a', [other]: 'b' });
  review.records = [
    { file, decision: 'pending', comment: 'Проверить рамку' },
    { file: other, decision: 'fix', comment: '' },
  ];

  assert.equal(status(review).fixes.length, 2);
  assert.throws(() => approve(review));
  assert.equal(validRecords([review.records[0], review.records[0]], review.files), false);
  assert.equal(validRecords(review.records, [other]), false);
});
