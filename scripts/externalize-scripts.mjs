// Next's static export embeds the theme bootstrap, runtime and flight data in
// classic scripts. Keep their parser order and allow only same-origin JS.
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = 'out';
const directory = '_next/static/bootstrap';
const assets = new Set();
await mkdir(join(root, directory), { recursive: true });
const files = (await readdir(root, { recursive: true })).filter(file => file.endsWith('.html'));
if (!files.length) throw new Error('Static export is empty');
for (const file of files) {
  const pending = [];
  const path = join(root, file);
  const html = await readFile(path, 'utf8');
  const output = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (tag, attrs, code) => {
    if (/\bsrc=/.test(attrs) || /\btype="application\/ld\+json"/.test(attrs)) return tag;
    // Fail on unfamiliar executable markup, including changes to Next's output.
    if (!/^(?: id="_R_")?$/.test(attrs) ||
        !/^(?:\(function\(\)\{|\(globalThis\["TURBOPACK"\]|\(self\.__next_f=|self\.__next_f\.push\()/.test(code)) {
      throw new Error('Review new inline script in ' + file);
    }
    const hash = createHash('sha256').update(code).digest();
    const filename = hash.toString('hex') + '.js';
    if (!assets.has(filename)) {
      assets.add(filename);
      pending.push(writeFile(join(root, directory, filename), code));
    }
    return `<script${attrs} src="/${directory}/${filename}" integrity="sha256-${hash.toString('base64')}"></script>`;
  });
  await Promise.all(pending.splice(0));
  await writeFile(path, output);
}
console.log(`Protected ${files.length} static documents with ${assets.size} shared or page-specific scripts.`);
