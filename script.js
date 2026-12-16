'use strict';

const menuBtn = document.getElementById('menuBtn');
const menuNav = document.getElementById('menuNav');
const topButton = document.getElementById('btnTopo');
const galleryButtons = [...document.querySelectorAll('.gallery-item')];
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('img-grande');
const lightboxCaption = document.getElementById('lightboxCaption');
const closeLightboxButton = document.getElementById('lightboxClose');
const previousButton = document.getElementById('lightboxPrev');
const nextButton = document.getElementById('lightboxNext');
let activeImageIndex = 0;
let lastFocusedElement = null;

// Menu mobile: abre, fecha ao selecionar um link e atualiza os atributos acessíveis.
function setMenuOpen(isOpen) {
  if (!menuBtn || !menuNav) return;
  menuNav.classList.toggle('active', isOpen);
  menuBtn.setAttribute('aria-expanded', String(isOpen));
  menuBtn.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
}

menuBtn?.addEventListener('click', () => {
  const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
  setMenuOpen(!isOpen);
});

menuNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('click', (event) => {
  if (window.innerWidth <= 700 && menuNav?.classList.contains('active')) {
    const clickedInsideMenu = menuNav.contains(event.target) || menuBtn?.contains(event.target);
    if (!clickedInsideMenu) setMenuOpen(false);
  }
});

// Botão de retorno ao topo.
function updateTopButton() {
  topButton?.classList.toggle('visible', window.scrollY > 450);
}

window.addEventListener('scroll', updateTopButton, { passive: true });
updateTopButton();
topButton?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Ano automático no rodapé.
const yearElement = document.getElementById('currentYear');
if (yearElement) yearElement.textContent = String(new Date().getFullYear());

// Galeria com navegação por botões, teclado e fechamento pelo fundo.
function showImage(index) {
  if (!galleryButtons.length || !lightboxImage) return;
  activeImageIndex = (index + galleryButtons.length) % galleryButtons.length;
  const selected = galleryButtons[activeImageIndex];
  const image = selected.querySelector('img');
  lightboxImage.src = selected.dataset.full || image?.src || '';
  lightboxImage.alt = selected.dataset.alt || image?.alt || 'Foto do MC Urubu do Asfalto';
  lightboxCaption.textContent = lightboxImage.alt;
}

function openLightbox(index) {
  if (!lightbox) return;
  lastFocusedElement = document.activeElement;
  showImage(index);
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  closeLightboxButton?.focus();
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  lightboxImage.src = '';
  lastFocusedElement?.focus?.();
}

galleryButtons.forEach((button, index) => {
  button.addEventListener('click', () => openLightbox(index));
});

closeLightboxButton?.addEventListener('click', closeLightbox);
previousButton?.addEventListener('click', () => showImage(activeImageIndex - 1));
nextButton?.addEventListener('click', () => showImage(activeImageIndex + 1));

lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (event) => {
  if (!lightbox?.classList.contains('open')) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') showImage(activeImageIndex - 1);
  if (event.key === 'ArrowRight') showImage(activeImageIndex + 1);
});
