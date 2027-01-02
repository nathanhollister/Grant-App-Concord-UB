'use strict';
(() => {
  const selector = document.getElementById('file');
  const title = document.getElementById('table-title');
  const status = document.getElementById('file-info');
  const preview = document.getElementById('preview');
  const sources = document.getElementById('publisher-list');
  const list = sources.querySelector('ul');
  const copyStatus = document.getElementById('copy-status');
  const node = (name, label) => {
    const item = document.createElement(name);
    item.textContent = label;
    return item;
  };

  function publisherLink(url) {
    const link = node('a', sourceTitles[url] + ' ↗');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.referrerPolicy = 'no-referrer';
    link.setAttribute('aria-describedby', 'new-tab-note');
    return link;
  }

  function showTable(key) {
    const valid = Object.prototype.hasOwnProperty.call(researchTables, key);
    if (key && !valid) {
      title.textContent = 'Table unavailable';
      status.textContent = 'Choose another research table from the list.';
      selector.selectedIndex = -1;
      preview.replaceChildren();
      sources.hidden = true;
      return;
    }
    selector.value = key || selector.options[0].value;
    const rows = researchTables[selector.value];
    const dataset = selector.selectedOptions[0].textContent;
    const table = document.createElement('table');
    table.setAttribute('aria-labelledby', 'table-title');
    const header = table.createTHead().insertRow();
    const body = table.createTBody();
    const refs = new Set();
    for (const name of rows[0]) {
      const th = node('th', name);
      th.scope = 'col';
      header.append(th);
    }
    for (const row of rows.slice(1)) {
      const tr = body.insertRow();
      row.forEach((value, index) => {
        const cell = document.createElement(index ? 'td' : 'th');
        if (index === 0) cell.scope = 'row';
        const links = value.startsWith('https://') ? value.split(' | ') : [];
        if (links.length && links.every(u => Object.prototype.hasOwnProperty.call(sourceTitles, u))) {
          for (const url of links) {
            refs.add(url);
            cell.append(publisherLink(url));
          }
        } else {
          cell.textContent = value;
        }
        if (value.length > 60) cell.className = 'long';
        tr.append(cell);
      });
    }
    const items = [...refs].sort((a, b) => sourceTitles[a].localeCompare(sourceTitles[b]));
    sources.hidden = items.length === 0;
    sources.open = false;
    list.replaceChildren();
    copyStatus.textContent = '';
    for (const url of items) {
      const li = document.createElement('li');
      const copy = node('button', 'Copy link');
      copy.type = 'button';
      copy.setAttribute('aria-label', 'Copy link for ' + sourceTitles[url]);
      copy.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(url);
          copyStatus.textContent = 'Copied ' + sourceTitles[url] + '.';
        } catch {
          const field = document.createElement('input');
          field.type = 'text';
          field.readOnly = true;
          field.value = url;
          field.setAttribute('aria-label', 'Publisher web address');
          copy.replaceWith(field);
          field.select();
          copyStatus.textContent = 'Address selected. Use your device’s Copy command.';
        }
      });
      li.append(publisherLink(url), copy);
      list.append(li);
    }
    sources.querySelector('summary').textContent = 'Publisher links in this table (' + items.length + ')';
    title.textContent = dataset;
    status.textContent = (rows.length - 1) + ' rows · ' + rows[0].length + ' columns. ' +
      (items.length ? 'Match the year, location and population before citing a figure.' :
        'Planning aid. Confirm the requested figures with program or district records.');
    preview.replaceChildren(table);
    preview.scrollLeft = 0;
    preview.scrollTop = 0;
  }

  function fromAddress() {
    const q = new URLSearchParams(location.search);
    // Retain bookmarks created before tables used stable names.
    showTable(q.get('table') || (q.get('file') || '').replace(/^data\//, '').replace(/\.csv$/, ''));
  }
  selector.addEventListener('change', () => {
    history.pushState(null, '', '?table=' + encodeURIComponent(selector.value));
    showTable(selector.value);
  });
  window.addEventListener('popstate', fromAddress);
  fromAddress();
})();
