import './content.js';
const content = window.siteContent;

const gallery = document.querySelector('#gallery');
content.photos.forEach((photo, index) => {
  const card = document.createElement('button');
  card.className = 'polaroid reveal';
  card.style.setProperty('--tilt', index % 2 ? '1.4deg' : '-1.5deg');
  card.style.setProperty('--delay', `${(index % 3) * 90}ms`);
  card.setAttribute('aria-label', `Открыть фотографию: ${photo.caption}`);
  card.innerHTML = `<span class="polaroid__image"><img src="${photo.image}" alt="${photo.alt}" loading="lazy"></span><span class="polaroid__caption">${photo.caption}</span>`;
  card.addEventListener('click', () => {
    const dialog = document.querySelector('#lightbox');
    dialog.querySelector('img').src = photo.image;
    dialog.querySelector('img').alt = photo.alt;
    dialog.querySelector('p').textContent = photo.caption;
    dialog.showModal();
  });
  gallery.append(card);
});

document.querySelector('#reasons').innerHTML = content.reasons.map((reason, i) => `<article class="reason reveal" style="--delay:${i * 75}ms"><p>${reason}</p><span class="reason__heart">♡</span></article>`).join('');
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

const steps = [...document.querySelectorAll('.site-step')];
const previousButton = document.querySelector('#step-prev');
const nextButton = document.querySelector('#step-next');
const startButton = document.querySelector('#step-start');
const dots = [...document.querySelectorAll('.step-nav__dots i')];
if (steps.length && previousButton && nextButton && startButton) {
  let activeStep = 0;
  function showStep(index) {
    const direction = index >= activeStep ? 'forward' : 'backward';
    activeStep = Math.max(0, Math.min(steps.length - 1, index));
    steps.forEach((step, stepIndex) => {
      const active = stepIndex === activeStep;
      step.classList.toggle('is-active', active);
      step.classList.remove('step-forward', 'step-backward');
      if (active) step.classList.add(direction === 'forward' ? 'step-forward' : 'step-backward');
      step.setAttribute('aria-hidden', String(!active));
      if ('inert' in step) step.inert = !active;
    });
    previousButton.disabled = activeStep === 0;
    nextButton.innerHTML = activeStep === steps.length - 1 ? 'Сначала <span aria-hidden="true">↺</span>' : 'Вперёд <span aria-hidden="true">→</span>';
    dots.forEach((dot, dotIndex) => dot.classList.toggle('is-current', dotIndex === activeStep));
    document.querySelector('.step-nav__dots').setAttribute('aria-label', `Экран ${activeStep + 1} из ${steps.length}`);
    window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  previousButton.addEventListener('click', () => showStep(activeStep - 1));
  nextButton.addEventListener('click', () => showStep(activeStep === steps.length - 1 ? 0 : activeStep + 1));
  startButton.addEventListener('click', () => showStep(1));
}
