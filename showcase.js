const dialog = document.querySelector('dialog');
const viewer = dialog.querySelector('.viewer');

function showPreview(button) {
  const name = button.dataset.media;
  const image = name === 'neon';
  const media = document.createElement(image ? 'img' : 'video');
  if (image) {
    media.alt = button.querySelector('img').alt;
  } else {
    media.controls = true;
    media.playsInline = true;
    media.muted = true;
    media.poster = 'assets/' + name + '.webp';
    media.setAttribute('aria-label', button.getAttribute('aria-label'));
  }
  media.src = 'assets/' + name + (image ? '.webp' : '.mp4');
  viewer.replaceChildren(media);
  dialog.showModal();
  if (!image) media.play().catch(() => {
    // Playback may require another tap in low power mode. Keep native controls.
  });
}

if (typeof dialog.showModal === 'function') {
  document.querySelectorAll('[data-media]').forEach(button => {
    button.disabled = false;
    button.hidden = false;
    button.addEventListener('click', () => showPreview(button));
  });
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    viewer.querySelector('video')?.pause();
    viewer.replaceChildren();
  });
}
