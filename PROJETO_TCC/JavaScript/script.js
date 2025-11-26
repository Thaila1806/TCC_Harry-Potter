document.addEventListener('DOMContentLoaded', function () {
  const track = document.querySelector('.carousel-track');
  if (!track) return; // não há carrossel nesta página

  const slides = Array.from(track.querySelectorAll('img'));
  const prev = document.querySelector('.carousel-button.prev');
  const next = document.querySelector('.carousel-button.next');
  const dots = Array.from(document.querySelectorAll('.carousel-dots .dot'));
  let current = 0;

  function show(index) {
    slides.forEach((s, i) => {
      s.style.display = i === index ? 'block' : 'none';
    });
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
  }

  // Inicializa
  show(current);

  if (prev) prev.addEventListener('click', function () {
    current = (current - 1 + slides.length) % slides.length;
    show(current);
  });

  if (next) next.addEventListener('click', function () {
    current = (current + 1) % slides.length;
    show(current);
  });

  dots.forEach((d, i) => d.addEventListener('click', function () {
    current = i;
    show(current);
  }));
});
