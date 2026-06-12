/* =============================================
   PES Pro Event Solutions - Main JavaScript
   ============================================= */

// ── Splash screen ─────────────────────────────
(function () {
  const splash = document.getElementById('splash');
  if (!splash) return;

  const seen = sessionStorage.getItem('pes_splash_seen');
  if (seen) {
    // Already shown this session — remove immediately
    splash.style.display = 'none';
    return;
  }

  // Show for 2.2s then fade out
  document.body.style.overflow = 'hidden';
  setTimeout(() => {
    splash.classList.add('hide');
    splash.addEventListener('transitionend', () => {
      splash.style.display = 'none';
      document.body.style.overflow = '';
    }, { once: true });
    sessionStorage.setItem('pes_splash_seen', '1');
  }, 2200);
})();

document.addEventListener('DOMContentLoaded', () => {

  // ── Navbar scroll effect ──────────────────────
  const navbar = document.querySelector('.navbar');
  const onScroll = () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ── Highlight active nav link ─────────────────
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ── Mobile menu ───────────────────────────────
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileClose = document.querySelector('.mobile-close');

  hamburger?.addEventListener('click', () => mobileMenu?.classList.add('open'));
  mobileClose?.addEventListener('click', () => mobileMenu?.classList.remove('open'));
  mobileMenu?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });

  // ── Scroll fade-in animations ─────────────────
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // ── Contact form submission ───────────────────
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.querySelector('.form-success');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('.form-submit');
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    // Simulate submission (replace with real endpoint)
    setTimeout(() => {
      contactForm.style.display = 'none';
      if (formSuccess) formSuccess.classList.add('show');
    }, 1200);
  });

  // ── Smooth scroll for anchor links ───────────
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ── Counter animation ─────────────────────────
  const counters = document.querySelectorAll('.count-up');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = true;
        const target = parseInt(entry.target.dataset.target);
        let current = 0;
        const increment = target / 60;
        const update = () => {
          current = Math.min(current + increment, target);
          entry.target.textContent = Math.floor(current);
          if (current < target) requestAnimationFrame(update);
        };
        requestAnimationFrame(update);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));

  // ── Hero carousel ─────────────────────────────
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');

  if (slides.length > 0) {
    let current = 0;
    let autoTimer = null;

    const goTo = (index) => {
      slides[current].classList.remove('active');
      dots[current]?.classList.remove('active');
      current = (index + slides.length) % slides.length;
      slides[current].classList.add('active');
      dots[current]?.classList.add('active');
    };

    const startAuto = () => {
      stopAuto();
      autoTimer = setInterval(() => goTo(current + 1), 4000);
    };

    const stopAuto = () => {
      clearInterval(autoTimer);
    };

    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        goTo(parseInt(dot.dataset.target));
        stopAuto();
        setTimeout(startAuto, 8000);
      });
    });

    startAuto();
  }

});
