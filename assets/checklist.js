'use strict';
(() => {
  const key = document.currentScript.dataset.checksKey;
  const home = document.querySelector('.work');
  const project = document.getElementById('project');
  const checks = [...document.querySelectorAll('[data-check], input.submission-check, input.evidence-check')];
  const evidence = checks.filter(input => input.classList.contains('evidence-check'));
  const count = document.getElementById('task-count');
  const progress = document.getElementById('task-progress');
  const note = document.getElementById('save-note');
  const list = document.querySelector('.task-list');
  const controls = document.querySelector('.meta');
  const local = new Map();
  const storageKey = () => project ? key + ':' + project.value : key;
  const itemKey = input => input.dataset.check || input.id;
  let canSave = true;

  // Merge a single change into the latest record. Home and Overview share
  // submission keys but only Overview displays evidence collection tasks.
  function read() {
    const name = storageKey();
    if (canSave) {
      try {
        const saved = JSON.parse(localStorage.getItem(name) || '{}');
        local.set(name, saved && typeof saved === 'object' ? saved : {});
      } catch {
        canSave = false;
      }
    }
    if (!local.has(name)) local.set(name, {});
    return local.get(name);
  }

  function renderCounts() {
    if (progress) {
      const complete = checks.filter(box => box.checked).length;
      progress.value = complete;
      count.textContent = complete + ' of ' + checks.length + ' checked';
      note.textContent = canSave ? 'Saved in this browser' : 'This page only. Storage unavailable.';
    }
    if (evidence.length) {
      const total = evidence.filter(box => box.checked).length;
      document.getElementById('evidenceProgress').value = total;
      document.getElementById('progressLabel').textContent = total + ' / ' + evidence.length;
    }
  }

  function restore() {
    const state = read();
    checks.forEach(box => { box.checked = state[itemKey(box)] === true; });
    renderCounts();
  }

  checks.forEach(box => box.addEventListener('change', () => {
    const state = read();
    state[itemKey(box)] = box.checked;
    if (canSave) {
      try { localStorage.setItem(storageKey(), JSON.stringify(state)); }
      catch { canSave = false; }
    }
    renderCounts();
  }));
  project?.addEventListener('change', () => {
    list.scrollTop = 0;
    restore();
  });
  window.addEventListener('storage', event => {
    if (!event.key || event.key === storageKey()) restore();
  });
  window.addEventListener('pageshow', restore);
  restore();

  if (!home) return;
  const tabs = [...home.querySelectorAll('[role=tab]')];
  function select(active) {
    tabs.forEach(tab => {
      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      const chosen = tab === active;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      panel.hidden = !chosen;
      tab.setAttribute('aria-selected', String(chosen));
      tab.tabIndex = chosen ? 0 : -1;
    });
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', event => {
      const destination = {
        ArrowLeft: (i + tabs.length - 1) % tabs.length,
        ArrowRight: (i + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      }[event.key];
      if (destination === undefined) return;
      event.preventDefault();
      select(tabs[destination]);
      tabs[destination].focus();
    });
  });
  select(tabs[location.hash === '#annual-funding' ? 1 : 0]);
  window.addEventListener('hashchange', () => {
    if (location.hash === '#annual-funding') select(tabs[1]);
    if (location.hash === '#submission') select(tabs[0]);
  });
  home.classList.add('interactive');
  controls.hidden = false;
  home.querySelector('.tabs').hidden = false;
})();
