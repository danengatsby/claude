import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const routeNames = new Set(['start', 'ghid', ...Array.from({ length: 7 }, (_, i) => `m${i + 1}`), 'skilluri', 'test', 'diploma', 'glosar', 'ajutor', 'inscriere', 'manual']);
const externalOrServicePath = pathname => /^\/(?:agent|admin|analytics|acces|api)(?:\/|$)/.test(pathname);

function attributes(source) {
  const result = {};
  const pattern = /([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  for (const match of source.matchAll(pattern)) result[match[1].toLowerCase()] = match[2] ?? match[3] ?? match[4] ?? '';
  return result;
}
function plainText(source) {
  return source.replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]*>/g, ' ').replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/&(?:amp|lt|gt|quot|apos);/gi, ' ').replace(/&#\d+;|&#x[\da-f]+;/gi, ' ')
    .replace(/[\s\p{P}\p{S}]+/gu, '').trim();
}
function localUrl(raw, relFile) {
  try { return new URL(raw, `https://course.invalid/${relFile.replace(/^\//, '')}`); } catch { return null; }
}
function normalizedPath(url) {
  try { return decodeURIComponent(url.pathname).replace(/^\//, ''); } catch { return ''; }
}

export function auditHtml(relFile, source) {
  const issues = [];
  const tags = [...source.matchAll(/<(a|button|img|input|textarea|select|script|link|video|source|track|iframe|form)\b([^>]*)>/gi)]
    .map(match => ({ tag: match[1].toLowerCase(), raw: match[0], attrs: attributes(match[2]), index: match.index }));
  const ids = new Map();
  for (const match of source.matchAll(/<[a-z][^>]*>/gi)) {
    const id = attributes(match[0].replace(/^<[a-z][^\s/>]*/i, '').replace(/>$/, '')).id;
    if (!id) continue;
    if (ids.has(id)) issues.push(`${relFile}: duplicate id="${id}"`);
    else ids.set(id, match.index);
  }
  for (const item of tags) {
    const { tag, attrs, index } = item;
    if (['script', 'link', 'img', 'source', 'track', 'iframe', 'video'].includes(tag)) {
      const references = [];
      if (tag === 'script' || tag === 'link' || tag === 'img' || tag === 'source' || tag === 'track' || tag === 'iframe') {
        const attr = tag === 'link' ? (attrs.rel === 'stylesheet' ? 'href' : '') : tag === 'iframe' ? 'src' : tag === 'link' ? '' : 'src';
        if (attr && attrs[attr]) references.push(attrs[attr]);
      }
      if (tag === 'video') for (const attr of ['src', 'data-src', 'poster', 'data-poster']) if (attrs[attr]) references.push(attrs[attr]);
      for (const raw of references) {
        const url = localUrl(raw, relFile);
        if (!url || !['http:', 'https:'].includes(url.protocol) || url.hostname !== 'course.invalid' || externalOrServicePath(url.pathname)) continue;
        const target = path.resolve(root, normalizedPath(url));
        if (!target.startsWith(root + path.sep) || !fs.existsSync(target)) issues.push(`${relFile}: missing local ${tag} asset "${raw}"`);
      }
    }
    if (tag === 'img' && !Object.hasOwn(attrs, 'alt')) issues.push(`${relFile}: image at byte ${index} has no alt attribute`);
    if (tag === 'a' || tag === 'button') {
      const closeTag = `</${tag}>`;
      const end = source.indexOf(closeTag, index + item.raw.length);
      const content = end < 0 ? '' : source.slice(index + item.raw.length, end);
      if (!Object.hasOwn(attrs, 'hidden') && !attrs['aria-label'] && !attrs['aria-labelledby'] && !attrs.title && !plainText(content))
        issues.push(`${relFile}: empty accessible name on <${tag}> at byte ${index}`);
      if (tag === 'a' && !attrs.href && !Object.hasOwn(attrs, 'hidden'))
        issues.push(`${relFile}: visible link at byte ${index} has no href`);
      if (tag === 'a' && attrs.href) {
        const url = localUrl(attrs.href, relFile);
        if (url?.hostname === 'course.invalid' && url.hash.length > 1 && (attrs.href.startsWith('#') || url.pathname === `/${relFile.replace(/^\//, '')}`)) {
          const fragment = decodeURIComponent(url.hash.slice(1));
          const knownRoute = routeNames.has(fragment) || /^ghid-(?:[1-9]|1[0-3]|final)$/.test(fragment) ||
            /^m[1-7]-s[1-9]\d?$/.test(fragment) || /^(?:lectie|atelier|modul|manual)-\d+$/.test(fragment) ||
            /^lectie-\d+-lectura$/.test(fragment) || ['evaluare', 'cuprins', 'instrumente'].includes(fragment);
          if (!ids.has(fragment) && !knownRoute) issues.push(`${relFile}: link target "#${fragment}" has no matching id or course route`);
        } else if (url?.hostname === 'course.invalid' && !externalOrServicePath(url.pathname)) {
          let target = path.resolve(root, normalizedPath(url));
          if (url.pathname.endsWith('/')) target = path.join(target, 'index.html');
          if (!target.startsWith(root + path.sep) || !fs.existsSync(target)) issues.push(`${relFile}: link target "${attrs.href}" does not exist`);
        }
      }
    }
    if (['input', 'textarea', 'select'].includes(tag)) {
      const type = (attrs.type || 'text').toLowerCase();
      if (Object.hasOwn(attrs, 'hidden') || (tag === 'input' && ['hidden', 'button', 'submit', 'reset', 'image'].includes(type))) continue;
      const id = attrs.id;
      const labelledBy = (attrs['aria-labelledby'] || '').split(/\s+/).filter(Boolean);
      const hasAriaLabel = Boolean(attrs['aria-label']?.trim()) || (labelledBy.length > 0 && labelledBy.every(name => ids.has(name)));
      const hasForLabel = id && [...source.matchAll(/<label\b([^>]*)>([\s\S]*?)<\/label>/gi)].some(label => attributes(label[1]).for === id && plainText(label[2]));
      const wrapped = [...source.matchAll(/<label\b[^>]*>([\s\S]*?)<\/label>/gi)].some(label => {
        const inner = label[1];
        return inner.includes(item.raw) && plainText(inner.replace(item.raw, ''));
      });
      if (!hasAriaLabel && !hasForLabel && !wrapped) issues.push(`${relFile}: ${tag}${id ? `#${id}` : ''} has no accessible label`);
    }
  }
  for (const link of source.matchAll(/<label\b([^>]*)>/gi)) {
    const labelAttrs = attributes(link[1]);
    if (labelAttrs.for && !ids.has(labelAttrs.for)) issues.push(`${relFile}: label points to missing id="${labelAttrs.for}"`);
  }
  const title = source.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '';
  if (!plainText(title)) issues.push(`${relFile}: page title is empty`);
  const description = [...source.matchAll(/<meta\b([^>]*)>/gi)].map(match => attributes(match[1]))
    .find(attrs => attrs.name?.toLowerCase() === 'description');
  if (!description?.content?.trim()) issues.push(`${relFile}: meta description is missing or empty`);
  return { issues, controlIds: tags.filter(item => ['input', 'textarea', 'select', 'button'].includes(item.tag) && item.attrs.id).map(item => item.attrs.id).sort() };
}

export function auditHandbook(relFile, pages) {
  const issues = [];
  if (!Array.isArray(pages) || !pages.length) return [`${relFile}: handbook is empty or not an array`];
  pages.forEach((page, pageIndex) => {
    if (!Array.isArray(page) || !page.length) {
      issues.push(`${relFile}: page ${pageIndex + 1} has no entries`);
      return;
    }
    page.forEach((entry, entryIndex) => {
      const where = `${relFile}: page ${pageIndex + 1}, entry ${entryIndex + 1}`;
      if (!Array.isArray(entry) || !['image', 'p', 'h', 'sub'].includes(entry[0]) || typeof entry[1] !== 'string' || !entry[1].trim()) {
        issues.push(`${where} has a missing or invalid required field`);
      } else if (entry[0] === 'image' && !/^data:image\/(?:jpeg|png|webp);base64,/i.test(entry[1])) {
        issues.push(`${where} has an invalid image data URL`);
      }
    });
  });
  return issues;
}
