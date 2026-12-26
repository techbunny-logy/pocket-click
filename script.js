document.addEventListener('DOMContentLoaded', () => {
  // 1. 3-CARD ROTATING CAROUSEL
  const cards = document.querySelectorAll('.arrival-card');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const stage = document.querySelector('.carousel-stage');
  let activeIndex = 1;

  function updateCarousel() {
    cards.forEach((card, i) => {
      card.classList.remove('pos-left', 'pos-center', 'pos-right');

      if (i === activeIndex) {
        card.classList.add('pos-center');
      } else if (i === (activeIndex + 2) % 3) {
        card.classList.add('pos-left');
      } else {
        card.classList.add('pos-right');
      }
    });
  }

  cards.forEach((card, i) => {
    card.addEventListener('click', (e) => {
      if (i !== activeIndex) {
        e.preventDefault();
        activeIndex = i;
        updateCarousel();
      }
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      activeIndex = (activeIndex + 2) % 3;
      updateCarousel();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      activeIndex = (activeIndex + 1) % 3;
      updateCarousel();
    });
  }

  let autoSlide = setInterval(() => {
    activeIndex = (activeIndex + 1) % 3;
    updateCarousel();
  }, 3500);

  if (stage) {
    stage.addEventListener('mouseenter', () => clearInterval(autoSlide));
    stage.addEventListener('mouseleave', () => {
      autoSlide = setInterval(() => {
        activeIndex = (activeIndex + 1) % 3;
        updateCarousel();
      }, 3500);
    });
  }

  updateCarousel();

  // 2. SCROLL REVEAL ANIMATION
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));

  // 3. PARALLAX WATERMARK DRIFT
  const watermark = document.getElementById('watermark');
  if (watermark) {
    window.addEventListener('scroll', () => {
      const rect = watermark.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const shift = (window.innerHeight - rect.top) * 0.06;
        watermark.style.transform = `translateX(${shift - 25}px)`;
      }
    });
  }
});
