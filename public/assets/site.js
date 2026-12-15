const full = document.querySelector('#fullscreen');
full?.addEventListener('click', async event => {
  const preview = document.querySelector('.paper img');
  if (!preview.requestFullscreen) return;
  event.preventDefault();
  try {
    await preview.requestFullscreen();
  } catch {
    location.assign(full.href);
  }
});

// Keep both mailto links usable even if the browser blocks clipboard access.
const address = document.querySelector('.site-foot .address');
if (address) {
  const copy = document.createElement('button');
  copy.type = 'button';
  copy.className = 'copy-email';
  copy.title = 'Copy email address';
  copy.setAttribute('aria-label', copy.title);
  copy.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.7" aria-hidden="true">
    <path d="M9 15H4V3h11v4M9 8h11v13H9z"/>
  </svg><span class="copy-status" role="status"></span>`;
  address.after(copy);
  const status = copy.querySelector('.copy-status');
  let reset;
  copy.addEventListener('click', async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(address.textContent.trim());
      status.textContent = 'Copied!';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Selected — copy manually';
    }
    reset = setTimeout(() => { status.textContent = ''; }, 3000);
  });
}
