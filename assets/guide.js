(() => {
  'use strict';
  const county = document.querySelector('#county');
  if (county) {
    const rows = Array.from(document.querySelectorAll('tr[data-county]'));
    const status = document.querySelector('#school-status');
    const apply = () => {
      const names = new Set();
      for (const row of rows) {
        row.hidden = Boolean(county.value && county.value !== row.dataset.county);
        if (!row.hidden) names.add(row.dataset.school);
      }
      status.textContent = names.size + (names.size === 1 ? ' school' : ' schools') + ' shown';
    };
    const restore = () => {
      const val = new URLSearchParams(location.search).get('county');
      county.value = Array.from(county.options).some(o => o.value === val) ? val : '';
      apply();
    };
    county.addEventListener('change', () => {
      const url = new URL(location.href);
      if (county.value) url.searchParams.set('county',county.value);
      else url.searchParams.delete('county');
      history.replaceState(null,'',url);
      apply();
    });
    window.addEventListener('pageshow', restore);
    restore();
    document.querySelector('#county-control').hidden = false;
  }

  const search = document.querySelector('#source-filter');
  if (search) {
    const sections = Array.from(document.querySelectorAll('main > section:not(#downloads)')).map(node => {
      const section = node.querySelector('h2').textContent;
      const rows = Array.from(node.querySelectorAll('tbody tr')).map(row => ({
        row, text: [section, row.innerText, ...Array.from(row.querySelectorAll('a'), a=>[a.hostname, a.title].join(" "))].join(' ').toLowerCase()
      }));
      return {node,rows};
    }).filter(s=>s.rows.length);
    const update = () => {
      const terms = search.value.toLowerCase().trim().split(/\s+/);
      let count = 0;
      for (const {node, rows} of sections) {
        let visible = 0;
        for (const {row,text} of rows) {
          row.hidden = !terms.every(t => text.includes(t));
          if (!row.hidden) visible++;
        }
        node.hidden = !visible;
        count += visible;
      }
      document.querySelector('#source-count').textContent = count ? count + (count === 1 ? ' source' : ' sources') : 'No matches. Try fewer words.';
    };
    const clear = () => {search.value = ''; update();};
    search.addEventListener('input', update);
    document.querySelector('#source-reset').addEventListener('click', () => {clear(); search.focus();});
    document.querySelectorAll('main a[href^="#"]').forEach(a => a.addEventListener('click',clear));
    window.addEventListener('hashchange', () => {
      if (!search.value) return;
      clear();
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    });
    document.querySelector('#search-controls').hidden = false;
    update();
  }
})();
