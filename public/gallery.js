const viewer = document.querySelector('.viewer');

if (typeof viewer.showModal === 'function') {
  const title = viewer.querySelector('#image-title');
  const image = viewer.querySelector('img');

  document.querySelector('.gallery').addEventListener('click', (event) => {
    const link = event.target.closest('.work');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    title.textContent = link.querySelector('.work-title').textContent;
    image.alt = link.querySelector('img').alt;
    image.src = link.href;
    viewer.showModal();
  });
}
