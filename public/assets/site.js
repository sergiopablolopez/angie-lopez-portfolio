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
