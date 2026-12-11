const bundles = {
  ro: {
    guide: () => import('./course-content/ro/guide.js'),
    catalog: () => import('./course-content/ro/catalog.js'),
    practice: () => import('./course-content/ro/practice.js'),
    glossary: () => import('./course-content/ro/glossary.js'),
  },
  en: {
    guide: () => import('./course-content/en/guide.js'),
    catalog: () => import('./course-content/en/catalog.js'),
    practice: () => import('./course-content/en/practice.js'),
    glossary: () => import('./course-content/en/glossary.js'),
  },
};
const loaded = new Map();
const moduleViews = new Set(['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7']);
const viewBundles = {
  ghid: ['guide'],
  test: ['guide', 'practice'],
  skilluri: ['catalog'],
  glosar: ['glossary'],
};

export function loadCourseContent(locale, name) {
  const loader = bundles[locale]?.[name];
  if (!loader) return Promise.reject(new Error('Unknown course content bundle'));
  const key = `${locale}:${name}`;
  if (!loaded.has(key)) loaded.set(key, loader().catch(error => {
    loaded.delete(key);
    throw error;
  }));
  return loaded.get(key);
}

export async function loadViewContent(locale, view) {
  const names = new Set(viewBundles[view] || []);
  if (moduleViews.has(view)) { names.add('glossary'); names.add('practice'); }
  const entries = await Promise.all([...names].map(async name => [name, await loadCourseContent(locale, name)]));
  return Object.fromEntries(entries);
}


export function createHandbookRuntime(manual) {
  const chapterRequests = new Map();
  let allRequest;

  function loadAll() {
    if (manual.every(chapter => Array.isArray(chapter.blocks))) return Promise.resolve();
    if (!allRequest) {
      allRequest = fetch('continut-manual.json?v=2').then(async response => {
        if (!response.ok) throw new Error('manual');
        const blocks = await response.json();
        if (!Array.isArray(blocks) || blocks.length !== manual.length) throw new Error('contents');
        manual.forEach((chapter, i) => { chapter.blocks = blocks[i]; });
      }).catch(error => { allRequest = null; throw error; });
    }
    return allRequest;
  }

  function loadChapter(index) {
    const chapter = manual[index];
    if (!chapter) return Promise.reject(new Error('chapter'));
    if (Array.isArray(chapter.blocks)) return Promise.resolve();
    if (!chapterRequests.has(index)) {
      const request = fetch(`continut-manual/${index + 1}.json?v=1`).then(async response => {
        if (!response.ok) throw new Error('chapter');
        const blocks = await response.json();
        if (!Array.isArray(blocks)) throw new Error('chapter');
        chapter.blocks = blocks;
      }).catch(async () => {
        chapterRequests.delete(index);
        await loadAll();
      });
      chapterRequests.set(index, request);
    }
    return chapterRequests.get(index);
  }

  function readWhenReady(container, index, render) {
    if (Array.isArray(manual[index]?.blocks)) { render(); return; }
    const en = document.documentElement.lang === 'en';
    const status = document.createElement('p');
    status.setAttribute('role', 'status');
    status.textContent = en ? 'Loading the handbook…' : 'Se încarcă manualul…';
    container.replaceChildren(status);
    loadChapter(index).then(() => {
      if (status.isConnected) { status.remove(); render(); }
    }).catch(() => {
      if (!status.isConnected) return;
      status.textContent = en ? 'The handbook could not be loaded. ' : 'Manualul nu s-a putut încărca. ';
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.className = 'btn';
      retry.textContent = en ? 'Try again' : 'Încearcă din nou';
      retry.onclick = () => readWhenReady(container, index, render);
      status.append(retry);
    });
  }

  function bookBlocks(container, index) {
    const chapter = manual[index];
    const frag = document.createDocumentFragment();
    const en = document.documentElement.lang === 'en';
    for (const [kind, value] of chapter.blocks) {
      if (kind === 'image') {
        const image = document.createElement('img');
        image.src = value;
        image.alt = en ? 'Original Romanian page image: ' + chapter.title : chapter.title.startsWith('Coperta') ? chapter.title : 'Ilustrație din „' + chapter.title + '”';
        if (en) image.title = 'Original page scan in Romanian; the text below is translated into English.';
        image.loading = 'lazy';
        frag.append(image);
      } else {
        const node = document.createElement(kind === 'p' ? 'p' : 'h3');
        node.textContent = value;
        frag.append(node);
      }
    }
    container.append(frag);
  }

  function showChapter(container, index) {
    readWhenReady(container, index, () => bookBlocks(container, index));
  }

  return { loadAll, readWhenReady, bookBlocks, showChapter };
}
