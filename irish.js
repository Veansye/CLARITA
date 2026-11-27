
const memoryDetails = {
  1: {
    video: 'videos/video1.mp4',
    title: 'The beginning',
    description: 'A beautiful moment that will always have a place in my heart.'
  },
  2: {
    video: 'videos/video2.mp4',
    title: 'A day to remember',
    description: 'A day filled with laughter, happiness, and the best kind of memories.'
  },
  3: {
    video: 'videos/video3.mp4',
    title: 'Little joys',
    description: 'One of those little moments that made everything feel special.'
  },
  4: {
    video: 'videos/video4.mp4',
    title: 'One for the books',
    description: 'A little moment worth keeping forever.'
  },
  5: {
    video: 'videos/video5.mp4',
    title: 'A favorite feeling',
    description: 'A memory that never fails to make me smile.'
  },
  6: {
    video: 'videos/video6.mp4',
    title: 'Good times',
    description: 'Another unforgettable day in this beautiful journey.'
  },
  7: {
    video: 'videos/video7.mp4',
    title: 'Wish we could rewind',
    description: 'The moments I wish could last just a little longer.'
  },
  8: {
    video: 'videos/video8.mp4',
    title: 'A little magic',
    description: 'A special memory captured just as it happened.'
  },
  9: {
    video: 'videos/video9.mp4',
    title: 'My kind of day',
    description: 'A moment I know I will look back on with a smile.'
  },
  10: {
    video: 'videos/video10.mp4',
    title: 'To be continued',
    description: 'The last memory in this little collection, but never the last one to make.'
  }
};


// ===================================
// MOBILE NAVIGATION
// ===================================

const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');

menuToggle?.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('open');

  menuToggle.setAttribute('aria-expanded', String(isOpen));

  menuToggle.setAttribute(
    'aria-label',
    isOpen ? 'Close navigation' : 'Open navigation'
  );
});

siteNav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});


// ===================================
// READING PROGRESS BAR
// ===================================

const progressBar = document.getElementById('progressBar');

function updateProgress() {
  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress = scrollable > 0
    ? (window.scrollY / scrollable) * 100
    : 0;

  if (progressBar) {
    progressBar.style.width = `${progress}%`;
  }
}

window.addEventListener('scroll', updateProgress, {
  passive: true
});

updateProgress();


// ===================================
// SCROLL REVEAL ANIMATIONS
// ===================================

const revealObserver = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add('visible');

      revealObserver.unobserve(entry.target);

    }

  });

}, {
  threshold: 0.12
});

document.querySelectorAll('.reveal').forEach(element => {
  revealObserver.observe(element);
});


// ===================================
// MEMORY VIDEO POPUP
// ===================================

const modal = document.getElementById('memoryModal');
const video = document.getElementById('memoryVideo');
const videoSource = document.getElementById('videoSource');

const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('memoryDescription');

const closeModalButton = document.getElementById('closeModal');

let lastFocusedElement = null;


function openMemory(number) {

  const memory = memoryDetails[number];

  if (!memory || !modal || !video || !videoSource) return;

  lastFocusedElement = document.activeElement;

  video.pause();
  video.currentTime = 0;

  videoSource.src = memory.video;

  video.load();

  modalTitle.textContent = memory.title;
  modalDescription.textContent = memory.description;

  modal.classList.add('open');

  modal.setAttribute('aria-hidden', 'false');

  document.body.style.overflow = 'hidden';

  closeModalButton?.focus();

}


function closeMemory() {

  if (!modal || !video) return;

  video.pause();

  video.currentTime = 0;

  modal.classList.remove('open');

  modal.setAttribute('aria-hidden', 'true');

  document.body.style.overflow = '';

  lastFocusedElement?.focus();

}


// CLICK POLAROIDS

document.querySelectorAll('[data-memory]').forEach(card => {

  card.addEventListener('click', () => {

    openMemory(Number(card.dataset.memory));

  });

});


// CLOSE BUTTON

closeModalButton?.addEventListener('click', closeMemory);


// CLICK OUTSIDE POPUP

modal?.querySelectorAll('[data-close-modal]').forEach(el => {

  el.addEventListener('click', closeMemory);

});


// ESCAPE KEY

document.addEventListener('keydown', event => {

  if (
    event.key === 'Escape' &&
    modal?.classList.contains('open')
  ) {

    closeMemory();

  }

});


// ===================================
// EXPANDING CAROUSEL
// ===================================

const slides = [...document.querySelectorAll('.slide')];

const prevButton = document.getElementById('prevSlide');
const nextButton = document.getElementById('nextSlide');

const slideCounter = document.getElementById('slideCounter');

const dotsContainer = document.getElementById('carouselDots');

let currentIndex = 0;


// UPDATE CAROUSEL

function updateCarousel(index) {

  if (!slides.length) return;

  currentIndex = (index + slides.length) % slides.length;

  slides.forEach((slide, i) => {

    const active = i === currentIndex;

    slide.classList.toggle('active', active);

    slide.setAttribute(
      'aria-current',
      active ? 'true' : 'false'
    );

  });


  // UPDATE COUNTER

  if (slideCounter) {

    slideCounter.textContent =
      `${String(currentIndex + 1).padStart(2, '0')} — ${String(slides.length).padStart(2, '0')}`;

  }


  // UPDATE DOTS

  dotsContainer?.querySelectorAll('button').forEach((dot, i) => {

    dot.classList.toggle('active', i === currentIndex);

    dot.setAttribute(
      'aria-pressed',
      String(i === currentIndex)
    );

  });

}


// CREATE CAROUSEL DOTS

slides.forEach((slide, index) => {

  slide.addEventListener('click', () => {

    updateCarousel(index);

  });


  slide.setAttribute('tabindex', '0');

  slide.setAttribute('role', 'button');


  slide.addEventListener('keydown', event => {

    if (event.key === 'Enter' || event.key === ' ') {

      event.preventDefault();

      updateCarousel(index);

    }

  });


  const dot = document.createElement('button');

  dot.type = 'button';

  dot.setAttribute(
    'aria-label',
    `Show chapter ${index + 1}`
  );

  dot.addEventListener('click', () => {

    updateCarousel(index);

  });

  dotsContainer?.appendChild(dot);

});


// PREVIOUS BUTTON

prevButton?.addEventListener('click', () => {

  updateCarousel(currentIndex - 1);

});


// NEXT BUTTON

nextButton?.addEventListener('click', () => {

  updateCarousel(currentIndex + 1);

});


// INITIALIZE CAROUSEL

updateCarousel(0);


// ===================================
// AUTOMATIC FOOTER YEAR
// ===================================

document.getElementById('year').textContent =
  new Date().getFullYear();

