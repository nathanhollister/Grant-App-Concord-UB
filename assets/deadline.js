'use strict';
(() => {
  const counter = document.querySelector('[data-deadline]');
  if (!counter) return;
  const deadline = Date.parse(counter.dataset.deadline);
  const eastern = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York', year: 'numeric', month: 'numeric', day: 'numeric'
  });
  const dateOnly = time => {
    const fields = Object.fromEntries(eastern.formatToParts(time).map(part => [part.type, part.value]));
    return Date.UTC(fields.year, fields.month - 1, fields.day);
  };
  function updateDeadline() {
    const now = Date.now();
    const days = (dateOnly(deadline) - dateOnly(now)) / 86400000;
    counter.textContent = now >= deadline ? 'Closed' : days === 0 ? 'Due today' :
      days + (days === 1 ? ' day left' : ' days left');
    if (now < deadline) setTimeout(updateDeadline, Math.min(30000, deadline - now));
  }
  updateDeadline();
})();
