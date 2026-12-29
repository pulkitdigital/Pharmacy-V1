// Writes one ready HTML file per page, so every address works on plain static hosting
// and search engines see the text without running JavaScript.
import fs from 'node:fs';
import path from 'node:path';
import { ROUTES, NOT_FOUND, pageTitle, render } from '../.prerender/entry-server.js';

const escape = text => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const template = fs.readFileSync('dist/index.html', 'utf8');

for (const route of [...ROUTES, NOT_FOUND]) {
  const file = route === NOT_FOUND ? 'dist/404.html' : path.join('dist', route.path, 'index.html');
  const html = template
    .replace(/<title>.*?<\/title>/, () => `<title>${escape(pageTitle(route))}</title>`)
    .replace(
      /(<meta name="description" content=").*?"/,
      (_, start) => `${start}${escape(route.description)}"`,
    )
    .replace(
      '<div id="root"></div>',
      () => `<div id="root" data-page="${route.path}">${render(route.path)}</div>`,
    );
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  console.log('page', file);
}
fs.rmSync('.prerender', { recursive: true });
