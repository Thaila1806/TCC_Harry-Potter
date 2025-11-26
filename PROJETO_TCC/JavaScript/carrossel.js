document.addEventListener('DOMContentLoaded', () => {
  // Seleciona todos os carrosséis da página
  const carousels = document.querySelectorAll('.carousel');

  carousels.forEach(carousel => {
    const track = carousel.querySelector('.carousel-track');
    const slides = Array.from(track.children);
    const prevButton = carousel.querySelector('.prev');
    const nextButton = carousel.querySelector('.next');

    let index = 0;
    const autoplayInterval = 4000; // 4 segundos
    let autoplay;

    // Atualiza a posição do track
    function updateSlidePosition() {
      const slideWidth = slides[0].getBoundingClientRect().width;
      const slideGap = parseInt(getComputedStyle(slides[0]).marginRight) || 0;
      const offset = (slideWidth + slideGap) * index;
      track.style.transform = `translateX(-${offset}px)`;
    }

    // Move o slide
    function moveSlide(direction) {
      index += direction;

      // Loop infinito
      if (index < 0) index = slides.length - 1;
      if (index >= slides.length) index = 0;

      updateSlidePosition();
      resetAutoplay();
    }

    // Botões
    prevButton.addEventListener('click', () => moveSlide(-1));
    nextButton.addEventListener('click', () => moveSlide(1));

    // Ajusta ao redimensionar
    window.addEventListener('resize', updateSlidePosition);

    // Autoplay
    function startAutoplay() {
      autoplay = setInterval(() => moveSlide(1), autoplayInterval);
    }

    function resetAutoplay() {
      clearInterval(autoplay);
      startAutoplay();
    }

    startAutoplay();
  });
});
