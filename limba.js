(() => {
  const pageLanguage = document.documentElement.lang;
  const current = new URL(location.href);
  const preference = 'manualClaude.language';
  const explicit = current.searchParams.get('lang');
  function save(language) {
    try { localStorage.setItem(preference, language); } catch {}
  }
  if (location.hostname === 'danenachesoft.space') {
    document.addEventListener('DOMContentLoaded', () => {
      for (const link of document.querySelectorAll('[data-course-language]')) {
        link.href = 'https://claude.danenachesoft.space' + (link.dataset.courseLanguage === 'en' ? '/en/' : '/?lang=ro') + location.hash;
      }
    });
    return;
  }
  let previous;
  try { previous = localStorage.getItem(preference); } catch {}
  if (explicit === 'ro' || explicit === 'en') save(explicit);
  const target = explicit === 'ro' || explicit === 'en' ? explicit :
    (pageLanguage === 'ro' && previous === 'en' ? 'en' : pageLanguage);
  const targetPath = language => language === 'en' ? '/en/' : '/';
  current.searchParams.delete('lang');
  if (target !== pageLanguage) {
    current.pathname = targetPath(target);
    document.documentElement.setAttribute("data-language-redirect", "");
    location.replace(current.href);
    return;
  }
  if (explicit) history.replaceState(history.state, '', current.href);
  save(pageLanguage);
  document.addEventListener('DOMContentLoaded', () => {
    const links = [...document.querySelectorAll('[data-course-language]')];
    function refresh() {
      for (const link of links) {
        const url = new URL(location.href);
        const language = link.dataset.courseLanguage;
        url.pathname = targetPath(language);
        if (language === 'ro') url.searchParams.set('lang', 'ro');
        link.href = url.href;
      }
    }
    refresh();
    addEventListener('hashchange', refresh);
    addEventListener('focus', refresh);
    for (const link of links) {
      link.addEventListener('focus', refresh);
      link.addEventListener('pointerdown', refresh);
      link.addEventListener('contextmenu', refresh);
      link.addEventListener('click', event => {
        refresh();
        if (link.dataset.courseLanguage === pageLanguage && !event.ctrlKey && !event.metaKey) {
          event.preventDefault();
        }
      });
    }
  });
})();
