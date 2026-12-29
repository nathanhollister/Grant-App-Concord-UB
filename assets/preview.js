'use strict';

// Preserve commas, doubled quotes, line breaks and empty cells, including trailing ones.
function parseCSV(text) {
  const rows = [];
  let current = [], value = '', quoted = false;
  text = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') {
      if (quoted && text[i + 1] === '"') {
        value += '"';
        i++;
      } else quoted = !quoted;
    } else if (!quoted && c === ',') {
      current.push(value);
      value = '';
    } else if (!quoted && (c === '\r' || c === '\n')) {
      if (current.length || value) rows.push([...current, value]);
      current = [];
      value = '';
      if (c === '\r' && text[i + 1] === '\n') i++;
    } else value += c;
  }
  if (current.length || value) rows.push([...current, value]);
  if (quoted || rows.length < 2 || rows.some(row => row.length !== rows[0].length)) {
    throw new Error('The CSV structure is incomplete.');
  }
  return rows;
}

function makeTable(title, headings, rows) {
  const table = document.createElement('table');
  const caption = table.createCaption();
  caption.className = 'sr-only';
  caption.textContent = title;
  const head = table.createTHead().insertRow();
  const body = table.createTBody();
  headings.forEach((label, i) => {
    const th = document.createElement('th');
    th.scope = 'col';
    th.textContent = label;
    if (i > 0 && (label.length > 35 || rows.some(r => r[i].length > 55 && !r[i].startsWith('https://')))) {
      th.className = 'long';
    }
    head.append(th);
  });
  for (const values of rows) {
    const tr = body.insertRow();
    values.forEach((value, i) => {
      const cell = document.createElement(i ? 'td' : 'th');
      if (!i) cell.scope = 'row';
      if (/^https:\/\/[^\s]+$/i.test(value)) {
        const url = new URL(value);
        const link = document.createElement('a');
        link.href = url.href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.setAttribute('aria-describedby', 'new-tab-note');
        link.textContent = url.hostname.replace(/^www\./, '');
        link.title = value;
        cell.append(link);
      } else {
        cell.textContent = value;
        if (/^-?\d+(\.\d+)?$/.test(value)) cell.className = 'num';
      }
      tr.append(cell);
    });
  }
  return table;
}

async function showFile() {
  const file = new URLSearchParams(location.search).get('file');
  const options = document.getElementById('all-files');
  const info = document.getElementById('file-info');
  // Only the site's listed CSVs can be fetched. Never fetch the query string itself.
  const entry = Array.from(options.querySelectorAll('a')).find(a => a.getAttribute('href') === 'data/' + file);
  if (!entry) return;
  const name = entry.textContent.replace(/ \(CSV\)$/, '');
  document.title = name + ' | Concord UB Grant Research';
  document.getElementById('table-title').textContent = name;
  const save = document.getElementById('save-file');
  save.href = entry.href;
  save.hidden = false;
  options.hidden = true;
  info.textContent = 'Loading ' + file + '…';
  try {
    const result = await fetch(entry.href);
    if (!result.ok) throw new Error('File unavailable');
    const [head, ...rows] = parseCSV(await result.text());
    const view = document.getElementById('preview');
    view.append(makeTable(name, head, rows));
    view.hidden = false;
    info.textContent = file + ' · ' + rows.length + ' rows · ' + head.length + ' columns. Scroll across to see all columns.';
  } catch {
    info.textContent = 'The preview could not load. Use Download CSV to open the file in Excel.';
    options.hidden = false;
  }
}
showFile();
