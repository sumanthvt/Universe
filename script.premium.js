const galleryImages = [
  'assets/gallery/photo-09.jpg',
  'assets/gallery/photo-05.jpg',
  'assets/gallery/photo-10.jpg',
  'assets/gallery/photo-02.jpg',
  'assets/gallery/photo-04.jpg',
  'assets/gallery/photo-06.jpg',
  'assets/gallery/photo-07.jpg',
  'assets/gallery/photo-08.jpg',
  'assets/gallery/photo-01.jpg',
  'assets/gallery/photo-03.jpg'
];

const photoGrid = document.querySelector('#photoGrid');
const viewAll = document.querySelector('#viewAll');

viewAll.addEventListener('click', () => {
  const isExpanded = photoGrid.classList.toggle('show-all');
  viewAll.setAttribute('aria-expanded', String(isExpanded));
  viewAll.firstChild.textContent = isExpanded ? 'Show fewer photos ' : 'View all photos ';
});

const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightboxImage');
let currentIndex = 0;

function openLightbox(index) {
  currentIndex = index;
  lightboxImage.src = galleryImages[currentIndex];
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = '';
}

function moveLightbox(direction) {
  currentIndex = (currentIndex + direction + galleryImages.length) % galleryImages.length;
  lightboxImage.src = galleryImages[currentIndex];
}

photoGrid.querySelectorAll('.photo-card').forEach((card) => {
  card.addEventListener('click', () => openLightbox(Number(card.dataset.index)));
});

document.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
document.querySelector('.lightbox-prev').addEventListener('click', () => moveLightbox(-1));
document.querySelector('.lightbox-next').addEventListener('click', () => moveLightbox(1));

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (event) => {
  if (lightbox.hidden) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') moveLightbox(-1);
  if (event.key === 'ArrowRight') moveLightbox(1);
});

let touchStart = 0;
lightbox.addEventListener('touchstart', (event) => {
  touchStart = event.changedTouches[0].clientX;
}, { passive: true });
lightbox.addEventListener('touchend', (event) => {
  const distance = event.changedTouches[0].clientX - touchStart;
  if (Math.abs(distance) > 45) moveLightbox(distance < 0 ? 1 : -1);
}, { passive: true });

const shareButton = document.querySelector('#shareProfile');
const toast = document.querySelector('.toast');
shareButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
  } catch (error) {
    console.warn('Clipboard access unavailable');
  }
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2200);
});
