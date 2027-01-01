'use strict';
// No requests to Census servers. The address is also visible and selectable without JS.
const notice = document.getElementById('copy-result');
for (const button of document.querySelectorAll('.originals .copy')) {
  const text = button.closest('li').querySelector('code');
  button.hidden = false;
  let reset;
  button.addEventListener('click', async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(text.textContent);
      button.textContent = 'Copied';
      notice.textContent = 'Copied the Census address.';
    } catch {
      text.focus();
      const range = document.createRange();
      range.selectNodeContents(text);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = 'Select Copy';
      notice.textContent = 'Address selected. Use your device’s Copy command.';
    }
    reset = setTimeout(() => {
      button.textContent = 'Copy link';
      notice.textContent = '';
    }, 2600);
  });
}
