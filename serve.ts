// A tiny static server for app/ (Node 22, standard library only), only so
// the site can be opened locally without a build step:
//   node serve.ts               serves app/ on http://localhost:8080
//   node serve.ts --port 9000   serves it on another port
// It sends the MIME types a browser needs and refuses any path that would
// escape app/.

import { createReadStream, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const APP_ROOT = resolve(fileURLToPath(new URL('./app', import.meta.url)));

const MIME_TYPES = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.mjs', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.svg', 'image/svg+xml'],
  ['.png', 'image/png'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.webp', 'image/webp'],
  ['.ico', 'image/x-icon'],
]);

// The port comes from --port <n> when given, else 8080. Anything that is
// not a valid port number falls back to 8080 instead of failing.
function pickPort(argv) {
  const at = argv.indexOf('--port');
  const wanted = at === -1 ? Number.NaN : Number(argv[at + 1]);
  return Number.isInteger(wanted) && wanted > 0 && wanted < 65536 ? wanted : 8080;
}

// Resolve a request path to a file inside app/, or null when the path is
// invalid, escapes the root, or names something that is not a file.
function fileFor(pathname) {
  let clean = pathname;
  if (clean.endsWith('/')) clean += 'index.html';
  const file = resolve(join(APP_ROOT, normalize(clean)));
  if (file !== APP_ROOT && !file.startsWith(APP_ROOT + sep)) return null;
  try {
    if (!statSync(file).isFile()) return null;
  } catch {
    return null;
  }
  return file;
}

function serve(request, response) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
  } catch {
    response.writeHead(400).end('bad request');
    return;
  }
  const file = fileFor(pathname);
  if (file === null) {
    response.writeHead(404).end('not found');
    return;
  }
  response.writeHead(200, {
    'content-type': MIME_TYPES.get(extname(file).toLowerCase()) ?? 'application/octet-stream',
    'content-length': statSync(file).size,
    'cache-control': 'no-store',
  });
  createReadStream(file).pipe(response);
}

const port = pickPort(process.argv.slice(2));
createServer(serve).listen(port, '127.0.0.1', () => {
  console.log(`app/ is on http://localhost:${port}`);
});
