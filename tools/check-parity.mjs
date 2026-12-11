import fs from 'node:fs';
import vm from 'node:vm';
import { gzipSync } from 'node:zlib';
import { auditHandbook, auditHtml } from './audit-html.mjs';

const files = {
  roHtml: new URL('../index.html', import.meta.url),
  enHtml: new URL('../en/index.html', import.meta.url),
  roJs: new URL('../curs.js', import.meta.url),
  enJs: new URL('../en/curs.js', import.meta.url),
  roFallbackJs: new URL('../lectura.js', import.meta.url),
  enFallbackJs: new URL('../en/lectura.js', import.meta.url),
  sharedLoader: new URL('../course-content-loader.js', import.meta.url),
  roHandbook: new URL('../continut-manual.json', import.meta.url),
  enHandbook: new URL('../en/continut-manual.json', import.meta.url),
  roGuide: new URL('../course-content/ro/guide.js', import.meta.url),
  roCatalog: new URL('../course-content/ro/catalog.js', import.meta.url),
  roPractice: new URL('../course-content/ro/practice.js', import.meta.url),
  roGlossary: new URL('../course-content/ro/glossary.js', import.meta.url),
  enGuide: new URL('../course-content/en/guide.js', import.meta.url),
  enCatalog: new URL('../course-content/en/catalog.js', import.meta.url),
  enPractice: new URL('../course-content/en/practice.js', import.meta.url),
  enGlossary: new URL('../course-content/en/glossary.js', import.meta.url),
};
const content = {
  ro: { guide: await import(files.roGuide.href), catalog: await import(files.roCatalog.href), practice: await import(files.roPractice.href), glossary: await import(files.roGlossary.href) },
  en: { guide: await import(files.enGuide.href), catalog: await import(files.enCatalog.href), practice: await import(files.enPractice.href), glossary: await import(files.enGlossary.href) },
};
const read = url => fs.readFileSync(url, 'utf8');
function block(source, start, end) {
  const a = source.indexOf(start), b = source.indexOf(end, a + start.length);
  if (a < 0 || b < 0) throw new Error('Could not find block: ' + start);
  return source.slice(a, b);
}
function moduleSections(html) {
  return [...html.matchAll(/<section\b[^>]*\bdata-v="(m[1-7])"[^>]*>([\s\S]*?)<\/section>/g)]
    .map(([, id, body]) => ({
      id,
      lessons: [...body.matchAll(/<h3\b[^>]*>\s*(\d+\.\d+)\b/g)].map(([, n]) => n),
    }));
}
function moduleKeys(source) {
  const mod = block(source, 'const MODS=[', '];');
  return [...mod.matchAll(/\[\s*['"]m([1-7])['"]/g)].map(([, n]) => 'm' + n);
}
function quickCheckCounts(data) {
  return Object.fromEntries(Array.from({ length: 7 }, (_, i) => {
    const id = 'm' + (i + 1);
    return [id, Array.isArray(data.QC[id]) ? data.QC[id].length : 0];
  }));
}
function testSlots(source) {
  const body = block(source, 'const TB=', '\nconst manualObjectives=');
  const questions = vm.runInNewContext(body + '\nTB');
  return {
    slots: questions.length,
    versions: questions.reduce((count, slot) => count + (Array.isArray(slot) ? slot.length : 0), 0),
  };
}
function finalTestAnswerKeys(source) {
  const body = block(source, 'const TB=', '\nconst manualObjectives=');
  const questions = vm.runInNewContext(body + '\nTB');
  return questions.map(slot => slot.map(question => question[2]));
}
function quickCheckAnswerKeys(data) {
  return Object.fromEntries(Object.entries(data.QC).map(([module, items]) => [module, items.map(question => question[2])]));
}
function skillCount(data) {
  return data.SKC.reduce((count, [, skills]) => count + skills.length, 0);
}
function guideChapters(data) {
  return data.GH.length;
}
const roHtml = moduleSections(read(files.roHtml)), enHtml = moduleSections(read(files.enHtml));
const roJs = read(files.roJs), enJs = read(files.enJs);
const problems = [], expected = Array.from({ length: 7 }, (_, i) => 'm' + (i + 1));
for (const [label, sections] of [['RO HTML', roHtml], ['EN HTML', enHtml]]) {
  const ids = sections.map(x => x.id);
  if (JSON.stringify(ids) !== JSON.stringify(expected)) problems.push(label + ': module order is ' + ids.join(', '));
}
for (const id of expected) {
  const ro = roHtml.find(x => x.id === id), en = enHtml.find(x => x.id === id);
  if (ro && en && JSON.stringify(ro.lessons) !== JSON.stringify(en.lessons))
    problems.push(id + ': numbered lesson sequence differs (RO ' + ro.lessons.join(', ') + '; EN ' + en.lessons.join(', ') + ')');
}
for (const [label, source] of [['RO JS', roJs], ['EN JS', enJs]]) {
  const keys = moduleKeys(source);
  if (JSON.stringify(keys) !== JSON.stringify(expected)) problems.push(label + ': MODS keys are ' + keys.join(', '));
  const localeData = content[label === 'RO JS' ? 'ro' : 'en'];
  const qc = quickCheckCounts(localeData.practice);
  for (const id of expected) if (qc[id] !== 2) problems.push(label + ': ' + id + ' has ' + qc[id] + ' quick-check questions, expected 2');
  const test = testSlots(source);
  if (test.slots !== 20 || test.versions !== 40)
    problems.push(label + ': final test has ' + test.slots + ' slots/' + test.versions + ' versions, expected 20/40');
}
const roChapters = guideChapters(content.ro.guide), enChapters = guideChapters(content.en.guide);
if (roChapters !== enChapters) problems.push('Guide chapter count differs (RO ' + roChapters + ', EN ' + enChapters + ')');
const roSkills = skillCount(content.ro.catalog), enSkills = skillCount(content.en.catalog);
if (roSkills !== enSkills) problems.push('Custom skill catalog count differs (RO ' + roSkills + ', EN ' + enSkills + ')');
const roTestKeys = [...block(roJs, 'const TB=[', '\nconst manualObjectives=').matchAll(/,\s*['\"](m[1-7]|ghid)['\"]\]/g)].map(([, key]) => key);
const enTestKeys = [...block(enJs, 'const TB=[', '\nconst manualObjectives=').matchAll(/,\s*['\"](m[1-7]|ghid)['\"]\]/g)].map(([, key]) => key);
if (JSON.stringify(roTestKeys) !== JSON.stringify(enTestKeys)) problems.push('Final-test question module assignments or order differ between RO and EN');
if (JSON.stringify(finalTestAnswerKeys(roJs)) !== JSON.stringify(finalTestAnswerKeys(enJs)))
  problems.push('Final-test correct-answer positions differ between RO and EN');
if (JSON.stringify(quickCheckAnswerKeys(content.ro.practice)) !== JSON.stringify(quickCheckAnswerKeys(content.en.practice)))
  problems.push('Quick-check answer positions differ between RO and EN');
const handbookShapes = {}, handbookDocuments = {};
for (const [label, url] of [['RO', files.roHandbook], ['EN', files.enHandbook]]) {
  const pages = handbookDocuments[label] = JSON.parse(read(url));
  handbookShapes[label] = pages.map(page => page.reduce((counts, entry) => {
    counts[entry[0]] = (counts[entry[0]] || 0) + 1;
    return counts;
  }, {}));
}
if (JSON.stringify(handbookShapes.RO) !== JSON.stringify(handbookShapes.EN))
  problems.push('Handbook page count or per-page image/text-block structure differs between RO and EN');
const handbookTotals = handbookShapes.EN.reduce((totals, page) => {
  for (const [kind, count] of Object.entries(page)) totals[kind] = (totals[kind] || 0) + count;
  return totals;
}, {});

const htmlAudits = {};
for (const [label, relFile, url] of [['RO', 'index.html', files.roHtml], ['EN', 'en/index.html', files.enHtml]]) {
  const result = auditHtml(relFile, read(url));
  htmlAudits[label] = result;
  problems.push(...result.issues);
  problems.push(...auditHandbook(label === 'RO' ? 'continut-manual.json' : 'en/continut-manual.json', handbookDocuments[label]));
}
if (JSON.stringify(htmlAudits.RO.controlIds) !== JSON.stringify(htmlAudits.EN.controlIds))
  problems.push('Interactive controls (IDs) differ between the RO and EN pages');

const report = {
  modules: expected.length,
  numberedLessonsPerModule: Object.fromEntries(enHtml.map(m => [m.id, m.lessons.length])),
  numberedLessonsTotal: enHtml.reduce((n, m) => n + m.lessons.length, 0),
  quickCheckQuestionsPerModule: 2,
  finalTestSlots: testSlots(enJs).slots,
  finalTestVersions: testSlots(enJs).versions,
  guideChapters: enChapters,
  customSkillsInCatalog: enSkills,
  finalTestQuestionAssignments: enTestKeys.length,
  handbookPages: handbookShapes.EN.length,
  handbookEntries: handbookTotals,
  htmlChecks: Object.fromEntries(Object.entries(htmlAudits).map(([locale, result]) => [locale, { controls: result.controlIds.length, issues: result.issues.length }])),
  scriptSizes: Object.fromEntries([
    ['roPremium', files.roJs], ['enPremium', files.enJs],
    ['roFallback', files.roFallbackJs], ['enFallback', files.enFallbackJs],
    ['sharedLoader', files.sharedLoader],
  ].map(([name, file]) => {
    const bytes = fs.readFileSync(file);
    return [name, { bytes: bytes.length, gzipBytes: gzipSync(bytes).length }];
  })),
  lazyContentChunkSizes: Object.fromEntries(['ro', 'en'].map(locale => [locale, Object.fromEntries(['guide', 'catalog', 'practice', 'glossary'].map(name => {
    const file = new URL(`../course-content/${locale}/${name}.js`, import.meta.url);
    const bytes = fs.readFileSync(file);
    return [name, { bytes: bytes.length, gzipBytes: gzipSync(bytes).length }];
  }))])),
};
console.log(JSON.stringify(report, null, 2));
if (problems.length) {
  console.error('\nParity issues:\n- ' + problems.join('\n- '));
  process.exitCode = 1;
}
