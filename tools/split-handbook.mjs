import { readdir, mkdir, readFile, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const editions = [
  ['continut-manual.json', 'continut-manual'],
  ['en/continut-manual.json', 'en/continut-manual'],
];

const prepared = [];
for (const [source, directory] of editions) {
  const chapters = JSON.parse(await readFile(path.join(root, source), 'utf8'));
  if (!Array.isArray(chapters) || chapters.length !== 101 || chapters.some(chapter => !Array.isArray(chapter))) {
    throw new Error(`Unexpected handbook structure in ${source}`);
  }
  prepared.push([directory, chapters]);
}

for (const [directory, chapters] of prepared) {
  const target = path.join(root, directory);
  await mkdir(target, { recursive: true });
  const existing = await readdir(target);
  await Promise.all(existing.filter(name => /^\d+\.json$/.test(name)).map(async name => {
    const index = Number(name.slice(0, -5));
    if (index < 1 || index > chapters.length) {
      await unlink(path.join(target, name));
    }
  }));
  await Promise.all(chapters.map((chapter, index) =>
    writeFile(path.join(target, `${index + 1}.json`), JSON.stringify(chapter) + '\n')
  ));
}
