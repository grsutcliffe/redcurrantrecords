const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
if (menu && nav) {
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', event => {
    if (!event.target.closest('a')) return;
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  });
}
const viewer = document.querySelector('#viewer');
if (viewer) {
  document.querySelector('#close')?.addEventListener('click', () => viewer.close());
  document.querySelectorAll('.photo-button').forEach(button => {
    button.addEventListener('click', () => {
      const image = button.querySelector('img');
      if (!image?.naturalWidth) return;
      viewer.querySelector('img').src = image.currentSrc;
      viewer.querySelector('img').alt = image.alt;
      viewer.showModal();
    });
  });
}
document.querySelectorAll('.embed-button[data-video]').forEach(button => {
  const frame = button.parentElement.querySelector('.video-frame');
  if (!frame || !/^[A-Za-z0-9_-]{11}$/.test(button.dataset.video)) return;
  button.hidden = false;
  button.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + button.dataset.video + '?playsinline=1&autoplay=1';
    iframe.title = button.dataset.videoTitle || 'Music video';
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.replaceChildren(iframe);
    button.textContent = 'Video loaded';
    button.disabled = true;
    iframe.focus();
  }, {once:true});
});
document.querySelectorAll('.share-button').forEach(button => {
  const status = button.parentElement.querySelector('.share-status');
  const field = button.parentElement.querySelector('.share-url');
  button.hidden = false;
  button.addEventListener('click', async () => {
    const url = new URL(location.href);
    url.hash = '';
    url.search = '';
    const shareData = {title: button.dataset.shareTitle, url: url.href};
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url.href);
        status.textContent = 'Link copied.';
        return;
      }
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
    field.hidden = false;
    field.value = url.href;
    field.focus();
    field.select();
    status.textContent = 'Copy this link to share the release.';
  });
});
