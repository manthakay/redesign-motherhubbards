// Minimal carousel: no libraries, works offline.
// Slides sit side by side in .carousel-track; we shift the track with transform.
(function () {
  const carousel = document.querySelector('.carousel');
  if (!carousel) return;

  const track   = carousel.querySelector('.carousel-track');
  const slides  = carousel.querySelectorAll('.slide');
  const prevBtn = carousel.querySelector('.prev');
  const nextBtn = carousel.querySelector('.next');
  const counter = carousel.querySelector('.carousel-counter');
  const AUTOPLAY_MS = 5000;

  let index = 0;
  let timer = null;

  function show(i) {
    index = (i + slides.length) % slides.length;   // wrap around
    track.style.transform = `translateX(-${index * 100}%)`;
    counter.textContent = `${index + 1}/${slides.length}`;
  }

  function startAutoplay() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;
    stopAutoplay();
    timer = setInterval(() => show(index + 1), AUTOPLAY_MS);
  }
  function stopAutoplay() { clearInterval(timer); }

  prevBtn.addEventListener('click', () => show(index - 1));
  nextBtn.addEventListener('click', () => show(index + 1));

  // Pause while the user is interacting
  carousel.addEventListener('mouseenter', stopAutoplay);
  carousel.addEventListener('mouseleave', startAutoplay);
  carousel.addEventListener('focusin', stopAutoplay);
  carousel.addEventListener('focusout', startAutoplay);

  // Arrow-key support when the carousel has focus
  carousel.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft')  show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });

  show(0);
  startAutoplay();
})();
