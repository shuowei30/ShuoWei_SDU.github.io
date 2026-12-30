const photos = Array.from(document.querySelectorAll('.gallery figure a'));

function tripLabel(trip) {
  return Array.from(trip.querySelectorAll('h2 span'), item => item.textContent).join(' · ');
}

const viewer = document.querySelector('dialog');
if (viewer.showModal) {
  const image = viewer.querySelector('img');
  let current = 0;

  function show(index) {
    current = (index + photos.length) % photos.length;
    const link = photos[current];
    image.alt = link.querySelector('img').alt;
    image.src = link.href;
    viewer.querySelector('#photo-caption').textContent = link.nextElementSibling.textContent;
    viewer.querySelector('#photo-trip').textContent = tripLabel(link.closest('.trip'));
    viewer.querySelector('#photo-position').textContent = `${current + 1} / ${photos.length}`;
  }

  photos.forEach((link, index) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(index);
    viewer.showModal();
  }));
  viewer.querySelector('.prev').onclick = () => show(current - 1);
  viewer.querySelector('.next').onclick = () => show(current + 1);
  viewer.querySelector('.close').onclick = () => viewer.close();
  let start;
  image.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive: true});
  image.addEventListener('touchend', event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      show(current + (dx < 0 ? 1 : -1));
    }
  }, {passive: true});
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') show(current + 1);
    if (event.key === 'ArrowLeft') show(current - 1);
  });
}
