const photos = Array.from(document.querySelectorAll('.gallery a'));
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
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') show(current + 1);
    if (event.key === 'ArrowLeft') show(current - 1);
  });
}
