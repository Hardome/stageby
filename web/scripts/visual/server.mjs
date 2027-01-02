import { execFile } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

import { comparison, output } from './baseline.mjs';
import { validRecords } from './review.mjs';

const origin = 'http://127.0.0.1:41876';
const review = path.join(comparison, 'stageby-review.json');
const digest = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
const read = () => fs.readFileSync(review);

export function serve() {
  if (!fs.existsSync(review) || !fs.existsSync(path.join(comparison, 'index.html')))
    throw Error('Сначала создайте отчёт.');

  const server = http.createServer(handle);
  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') openReport();
    else throw err;
  });

  // cspell:ignore rundll
  function openReport() {
    if (process.platform === 'win32' && !process.env.STAGEBY_HEADLESS)
      execFile('rundll32.exe', ['url.dll,FileProtocolHandler', `${origin}/`]);
  }

  server.listen(41876, '127.0.0.1', () => {
    console.log(origin);
    openReport();
  });

  return server;
}

async function handle(req, res) {
  function reply(status, result) {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify(result));
  }

  if (req.headers.host !== '127.0.0.1:41876') return reply(403, {});

  if (req.method === 'GET' && ['/', '/index.html'].includes(req.url)) {
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Frame-Options': 'DENY',
      'Cache-Control': 'no-store',
    });

    const stream = fs.createReadStream(path.join(comparison, 'index.html'));
    stream.on('error', () => res.destroy());
    return stream.pipe(res);
  }

  if (req.url !== '/stageby-review.json') return reply(404, {});

  try {
    if (req.method === 'GET') {
      const buf = read();

      return reply(200, { ...JSON.parse(buf), revision: digest(buf) });
    }

    if (req.method !== 'POST' || req.headers.origin !== origin || req.headers['content-type'] !== 'application/json')
      return reply(403, {});

    return await persist(req, reply);
  } catch (err) {
    console.error(err.message);
    return reply(500, {});
  }
}

async function persist(req, reply) {
  let chunks = [],
    length = 0;

  for await (const part of req) {
    length += part.length;

    if (length > 4000000) return reply(413, {});

    chunks.push(part);
  }

  const { revision, records } = JSON.parse(Buffer.concat(chunks).toString('utf8'));

  // Проверка версии и замена файла идут без await, чтобы две вкладки не затёрли записи друг друга.
  const old = read();

  if (digest(old) !== revision) return reply(409, {});

  const previous = JSON.parse(old);

  if (previous.approvedAt || fs.existsSync(path.join(output, 'publishing'))) return reply(409, {});
  if (!validRecords(records, previous.files)) return reply(400, {});

  const bytes = Buffer.from(`${JSON.stringify({ ...previous, records }, null, 2)}\n`);

  if (!old.equals(bytes)) {
    fs.writeFileSync(`${review}.tmp`, bytes);
    fs.renameSync(`${review}.tmp`, review);
  }

  return reply(200, { revision: digest(bytes) });
}
