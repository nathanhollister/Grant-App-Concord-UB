'use strict';

// Keep the original citation in each download and offer the local record in the preview.
const accessLinks = {
  "boe.monroe.k12.wv.us/o/jms/staff/": "source-access.html#staff-540096000768",
  "gwhs.greenbriercountyschools.org/staff": "source-access.html#staff-540039000232",
  "gwhs.greenbriercountyschools.org/staff?page_no=2": "source-access.html#staff-540039000232",
  "wvtrio.org/wv-trio-programs/": "source-access.html#schools",
  "www.boe.merc.k12.wv.us/o/bhs/staff": "source-access.html#staff-540084000674",
  "www.boe.merc.k12.wv.us/o/mhs/staff/?page_no=1": "source-access.html#staff-540084000697",
  "www.ed.gov/grants-and-programs/grants-higher-education/federal-trio-programs/upward-bound-program-84047a": "source-access.html#ref-160",
  "www.ed.gov/grants-and-programs/grants-higher-education/federal-trio-programs/upward-bound-program/frequently-asked-questions-upward-bound-program-84047a": "source-access.html#ref-161",
  "www.ed.gov/media/document/fy-2024-ub-awards-109467.pdf": "source-access.html#awards",
  "www.ed.gov/media/document/ubfinal2025-113011.pdf": "source-access.html#awards",
  "www.scswv.us/o/scchs/staff?page_no=2": "source-access.html#staff-540135001603"
};
function sourceAccess(url) {
  const key = url.host + url.pathname + url.search;
  return accessLinks[key + url.hash] || accessLinks[key] || '';
}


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

// The downloaded CSV preserves the original citation. Only the preview uses local tables.
function censusReference(url) {
  if (!/(^|\.)census\.gov$/i.test(url.hostname)) return null;
  const path = url.pathname.toLowerCase();
  if (path.includes('/saipe/')) return ['districts', 'District poverty'];
  if (path.includes('/quickfacts/')) {
    const place = path.split('/').find(part => /^(us|wv|[a-z]+countywestvirginia)$/.test(part));
    if (!place) return ['households', 'Household data'];
    const area = place === 'wv' ? 'west-virginia' : place === 'us' ? 'united-states' :
      place.replace(/countywestvirginia$/, '');
    return ['households-' + area, 'Household data'];
  }
  if (path.includes('.s1501')) return ['education', 'Adult education'];
  if (path.includes('.s1702')) return ['family', 'Family poverty'];
  if (path.includes('.b19113') || path.includes('.s1901')) return ['family', 'Family income'];
  return ['main', 'Census tables'];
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
        const topic = censusReference(url);
        link.href = topic ? 'census.html#' + topic[0] : url.href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.setAttribute('aria-describedby', 'new-tab-note');
        link.textContent = topic ? topic[1] + ' ↗' : url.hostname.replace(/^www\./, '');
        link.title = topic ? 'View local Census table and original citation' : value;
        const alternate = sourceAccess(url);
          if (alternate) {
            link.href = alternate;
            link.textContent = 'Local record ↗';
            link.title = 'View the local entry and original source';
            link.setAttribute('aria-label', 'Local record and source for ' + headings[i] + ' (' + url.hostname + ')');
          }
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

// Only the published dropdown values can be loaded from the local data directory.
const select = document.getElementById('file');
const controls = document.getElementById('preview-controls');
const info = document.getElementById('file-info');
const view = document.getElementById('preview');
const save = document.getElementById('save-file');
const fallback = document.getElementById('all-files');
const valid = new Map(Array.from(select.options, opt => [opt.value, opt.textContent]));
let loadVersion = 0;

async function showFile() {
  const file = select.value;
  if (!valid.has(file)) return;
  const name = valid.get(file), version = ++loadVersion;
  document.title = name + ' | Concord UB Grant Research';
  document.getElementById('table-title').textContent = name;
  save.href = 'data/' + file;
  save.download = file;
  fallback.hidden = true;
  view.hidden = true;
  view.replaceChildren();
  info.textContent = 'Loading ' + file + '…';
  try {
    const response = await fetch('data/' + file + '?v=20270101-links1');
    if (!response.ok) throw new Error('File unavailable');
    const [head, ...rows] = parseCSV(await response.text());
    if (version !== loadVersion) return;
    view.replaceChildren(makeTable(name, head, rows));
    view.scrollTop = view.scrollLeft = 0;
    view.hidden = false;
    info.textContent = file + ' · ' + rows.length + ' rows · ' + head.length + ' columns. Scroll across to see all columns.';
  } catch {
    if (version !== loadVersion) return;
    info.textContent = 'The preview could not load. Use Download CSV to open the file in Excel.';
    fallback.hidden = false;
  }
}
function selectFromURL() {
  const initial = new URLSearchParams(location.search).get('file');
  select.value = valid.has(initial) ? initial : select.options[0].value;
  showFile();
}
controls.hidden = false;
select.addEventListener('change', () => {
  const url = new URL(location.href);
  url.searchParams.set('file', select.value);
  history.replaceState(null, '', url);
  showFile();
});
window.addEventListener('popstate', selectFromURL);
selectFromURL();
