import { content } from './content.js';

const gallery = document.querySelector('#gallery');
content.photos.forEach((photo, index) => {
  const card = document.createElement('button');
  card.className = 'polaroid reveal';
  card.style.setProperty('--tilt', index % 2 ? '1.4deg' : '-1.5deg');
  card.style.setProperty('--delay', `${(index % 3) * 90}ms`);
  card.setAttribute('aria-label', `Открыть фотографию: ${photo.caption}`);
  card.innerHTML = `<span class="polaroid__image"><img src="${photo.image}" alt="${photo.alt}" loading="lazy"></span><span class="polaroid__caption">${photo.caption}</span><span class="polaroid__number">0${index + 1}</span>`;
  card.addEventListener('click', () => {
    const dialog = document.querySelector('#lightbox');
    dialog.querySelector('img').src = photo.image;
    dialog.querySelector('img').alt = photo.alt;
    dialog.querySelector('p').textContent = photo.caption;
    dialog.showModal();
  });
  gallery.append(card);
});

document.querySelector('#reasons').innerHTML = content.reasons.map((reason, i) => `<article class="reason reveal" style="--delay:${i * 75}ms"><span class="reason__number">0${i + 1}</span><p>${reason}</p><span class="reason__heart">♡</span></article>`).join('');
document.querySelector('#letter-message').textContent = content.letter;
document.querySelector('#letter-sign').textContent = content.letterSign;
const letterVideo = document.querySelector('#letter-video');
if (content.video) {
  const video = document.createElement('video');
  video.controls = true;
  video.playsInline = true;
  video.preload = 'metadata';
  video.poster = 'assets/video/video-poster.svg';
  video.setAttribute('aria-label', 'Наше короткое видео');
  const source = document.createElement('source');
  source.src = content.video;
  source.type = 'video/mp4';
  video.append(source);
  letterVideo.append(video);
} else {
  letterVideo.classList.add('letter-video--empty');
  letterVideo.textContent = 'Здесь будет наше короткое видео';
}
document.title = content.pageTitle;

const envelope = document.querySelector('#envelope');
const toggleLetter = () => {
  const isOpen = envelope.classList.toggle('is-open');
  envelope.setAttribute('aria-expanded', String(isOpen));
  document.querySelector('#open-letter').textContent = isOpen ? 'Закрыть письмо' : 'Открыть письмо';
};
envelope.addEventListener('click', toggleLetter);
document.querySelector('#open-letter').addEventListener('click', toggleLetter);

const videoEnvelope = document.querySelector('#video-envelope');
const openVideoButton = document.querySelector('#open-video');
const toggleVideo = () => {
  const isOpen = videoEnvelope.classList.toggle('is-open');
  openVideoButton.setAttribute('aria-expanded', String(isOpen));
  openVideoButton.textContent = isOpen ? 'Закрыть видео' : 'Открыть видео';
};
openVideoButton.addEventListener('click', toggleVideo);

const dialog = document.querySelector('#lightbox');
dialog.querySelector('.lightbox__close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && dialog.open) dialog.close(); });

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
} else document.querySelectorAll('.reveal').forEach(element => element.classList.add('is-visible'));
