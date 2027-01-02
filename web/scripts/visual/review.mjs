// Ключ пары включает тему, разрешение и сценарий. Он задаёт область действия одной оценки.
export function validRecords(records, files) {
  if (!Array.isArray(records) || new Set(records.map((r) => r?.file)).size !== records.length) return false;

  return records.every(
    (row) =>
      row &&
      files.includes(row.file) &&
      ['ok', 'fix', 'pending'].includes(row.decision) &&
      typeof row.comment === 'string',
  );
}

export function status(review) {
  if (!validRecords(review.records, review.files)) throw Error('Неверные оценки в stageby-review.json');

  // Комментарий без галочки тоже передаём исполнителю как замечание.
  const fixes = review.records.filter((r) => r.decision === 'fix' || (r.decision === 'pending' && r.comment.trim()));
  const accepted = review.records.filter((r) => r.decision === 'ok').length;

  return { accepted, fixes, pending: review.files.length - accepted - fixes.length };
}

export function nextReview(previous, base, hashes) {
  if (previous?.base && previous.base !== base) throw Error('Для этой проверки уже закреплён другой коммит.');

  const round = (previous?.round ?? 0) + 1;

  // При пересъёмке история остаётся в JSON даже для экранов, совпавших с main.
  const history = [
    ...(previous?.previous ?? []),
    ...(previous?.records ?? []).map((row) => ({ ...row, round: round - 1 })),
  ];

  // Одобрение действительно только для той же версии пары.
  const records = (previous?.records ?? []).filter(
    (row) => previous.hashes?.[row.file] && previous.hashes[row.file] === hashes[row.file],
  );

  return { version: 2, base, round, previous: history, records, files: Object.keys(hashes), hashes };
}

export function approve(review) {
  const { fixes, pending } = status(review);

  if (fixes.length || pending) throw Error('Остались замечания или пары без оценки.');

  return { ...review, approvedAt: new Date().toISOString() };
}
