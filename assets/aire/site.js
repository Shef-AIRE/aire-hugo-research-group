(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const root = document.documentElement;
  const theme = $('#theme'), menu = $('#menu'), dialog = $('#search'), input = $('#query');
  const setTheme = mode => {
    root.dataset.theme = mode;
    theme.setAttribute('aria-label', 'Switch to ' + (mode === 'dark' ? 'light' : 'dark') + ' mode');
  };
  setTheme(root.dataset.theme || 'light');
  theme.onclick = () => {
    setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
    try { localStorage.setItem('aire-theme', root.dataset.theme); } catch {}
  };
  const setMenu = open => {
    menu.setAttribute('aria-expanded', String(open));
    $('#navigation').classList.toggle('open', open);
  };
  menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true');
  document.addEventListener('click', e => {
    if (!menu.contains(e.target)) setMenu(false);
    const filter = e.target.closest('[data-topic]');
    if (!filter) return;
    const topic = filter.dataset.topic;
    document.querySelectorAll('[data-topic]').forEach(b => b.setAttribute('aria-pressed',String(b===filter)));
    document.querySelectorAll('[data-topics]').forEach(item => {
      item.hidden = topic !== 'All' && !item.dataset.topics.split('|').includes(topic);
    });
    document.querySelectorAll('.project-group').forEach(group => {
      group.hidden = !group.querySelector('[data-topics]:not([hidden])');
    });
  });
  let items = window.aireIndex;
  const normal = s => s.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g, '');
  function search(){
    if (!items) return;
    const words = normal(input.value).trim().split(/\s+/).filter(Boolean);
    const score = entry => words.reduce((n,w) => n + Number(normal(entry.title+' '+(entry.keywords || '')).includes(w)),0);
    const hits = items.filter(entry => words.every(w => normal([entry.title,entry.keywords,entry.text].filter(Boolean).join(' ')).includes(w)))
      .sort((a,b) => score(b)-score(a) || Number(b.type==='Research')-Number(a.type==='Research') || a.title.localeCompare(b.title));
    const results = $('#results');
    results.replaceChildren();
    $('#count').textContent = hits.length ? hits.length + (hits.length===1?' result':' results') : 'No results. Try a name or a different keyword.';
    hits.forEach(entry => {
      const link = document.createElement('a'), tag = document.createElement('small');
      link.href = entry.url;
      link.textContent = entry.title;
      tag.textContent = entry.type;
      link.append(tag);
      results.append(link);
    });
  }
  const openSearch = async () => {
    setMenu(false);
    dialog.showModal();
    input.value = '';
    input.focus();
    if (!items) {
      $('#count').textContent = 'Loading…';
      try {
        const res = await fetch('/index.json');
        if (!res.ok) throw new Error();
        items = await res.json();
      } catch {
        $('#count').textContent = 'Search could not load. Please try again.';
        return;
      }
    }
    search();
  };
  $('#find').onclick = openSearch;
  $('#dismiss').onclick = () => dialog.close();
  input.oninput = search;
  input.onkeydown = e => { if (e.key === 'Enter') $('#results a')?.click(); };
  dialog.onclick = e => { if (e.target === dialog || e.target.closest('a')) dialog.close(); };
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') setMenu(false);
    if (e.key === '/' && !dialog.open && !e.ctrlKey && !e.altKey && !e.metaKey) {
      e.preventDefault(); openSearch();
    }
  });
  window.aireRefresh = () => { setMenu(false); if (dialog.open) dialog.close(); };
})();
