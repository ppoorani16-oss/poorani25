/**
 * POORANI – PORTFOLIO JAVASCRIPT
 * Handles: Navigation, Typed text, Scroll animations,
 *          Skill bar animation, Contact form, Back-to-top,
 *          Current year, Mobile menu, Active nav link
 */

/* ============================================================
   1. DOM READY HELPER
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHamburger();
  initTypedText();
  initScrollAnimations();
  initSkillBars();
  initLearningBars();
  initContactForm();
  initBackToTop();
  initYear();
  initActiveNavLinks();
});


/* ============================================================
   2. NAVBAR – shrink on scroll, change colour
   ============================================================ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');

  function handleScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
      // Update hamburger spans colour (handled via CSS .scrolled)
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run once on load
}


/* ============================================================
   3. MOBILE HAMBURGER MENU
   ============================================================ */
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    // Prevent body scroll when menu is open
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}


/* ============================================================
   4. TYPED TEXT EFFECT – hero section
   ============================================================ */
function initTypedText() {
  const el     = document.getElementById('typed-text');
  if (!el) return;

  const phrases = [
    'Data Analyst',
    'Python Developer',
    'Power BI Enthusiast',
    'ML Explorer',
    'Data Storyteller'
  ];

  let phraseIndex  = 0;
  let charIndex    = 0;
  let isDeleting   = false;
  let pauseCounter = 0;

  const TYPING_SPEED  = 95;
  const DELETE_SPEED  = 55;
  const PAUSE_AFTER   = 22;  // ticks at full word before deleting

  function type() {
    const current = phrases[phraseIndex];

    if (!isDeleting) {
      // Type forward
      el.textContent = current.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        // Finished typing – pause then start deleting
        isDeleting = true;
        setTimeout(type, PAUSE_AFTER * TYPING_SPEED);
        return;
      }
      setTimeout(type, TYPING_SPEED);
    } else {
      // Delete backward
      el.textContent = current.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(type, 400);
        return;
      }
      setTimeout(type, DELETE_SPEED);
    }
  }

  setTimeout(type, 800); // initial delay
}


/* ============================================================
   5. SCROLL ANIMATIONS (lightweight AOS replacement)
   Uses IntersectionObserver to add 'aos-animate' class
   when elements enter viewport.
   ============================================================ */
function initScrollAnimations() {
  // Check reduced motion preference
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    // Skip animation – make everything visible immediately
    document.querySelectorAll('[data-aos]').forEach(el => {
      el.classList.add('aos-animate');
    });
    return;
  }

  const options = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-aos-delay') || 0;
        setTimeout(() => {
          entry.target.classList.add('aos-animate');
        }, parseInt(delay));
        observer.unobserve(entry.target); // animate once
      }
    });
  }, options);

  document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));
}


/* ============================================================
   6. SKILL BAR ANIMATION
   Reads data-width attribute and animates progress bar
   when it scrolls into view.
   ============================================================ */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar[data-width]');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.getAttribute('data-width');
        // Small delay for visual polish
        setTimeout(() => {
          bar.style.width = width + '%';
        }, 200);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => observer.observe(bar));
}


/* ============================================================
   7. LEARNING JOURNEY BAR ANIMATION
   Same pattern as skill bars for .learn-fill elements.
   ============================================================ */
function initLearningBars() {
  const fills = document.querySelectorAll('.learn-fill[data-width]');
  if (!fills.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const width = fill.getAttribute('data-width');
        setTimeout(() => {
          fill.style.width = width + '%';
        }, 250);
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.3 });

  fills.forEach(fill => observer.observe(fill));
}


/* ============================================================
   8. CONTACT FORM – basic validation & success feedback
   ============================================================ */
function initContactForm() {
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = form.querySelector('#cf-name').value.trim();
    const email   = form.querySelector('#cf-email').value.trim();
    const message = form.querySelector('#cf-message').value.trim();

    // Basic validation
    if (!name) { shakeField('#cf-name'); return; }
    if (!isValidEmail(email)) { shakeField('#cf-email'); return; }
    if (!message) { shakeField('#cf-message'); return; }

    // Simulate successful submission (replace with real API / EmailJS / Formspree)
    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    setTimeout(() => {
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Send Message <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
      success.style.display = 'block';
      // Hide success after 6 seconds
      setTimeout(() => { success.style.display = 'none'; }, 6000);
    }, 1200);
  });

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function shakeField(selector) {
    const field = form.querySelector(selector);
    if (!field) return;
    field.style.borderColor = '#ef4444';
    field.style.animation = 'shake .35s ease';
    field.focus();
    setTimeout(() => {
      field.style.borderColor = '';
      field.style.animation = '';
    }, 800);
  }

  // Inject shake keyframes dynamically
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%,100% { transform: translateX(0); }
      20%      { transform: translateX(-8px); }
      40%      { transform: translateX(8px); }
      60%      { transform: translateX(-5px); }
      80%      { transform: translateX(5px); }
    }
  `;
  document.head.appendChild(style);
}


/* ============================================================
   9. BACK-TO-TOP BUTTON
   Shows after scrolling 400px; scrolls to top on click.
   ============================================================ */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


/* ============================================================
   10. CURRENT YEAR IN FOOTER
   ============================================================ */
function initYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}


/* ============================================================
   11. ACTIVE NAV LINK – highlight as user scrolls
   Uses IntersectionObserver on section elements.
   ============================================================ */
function initActiveNavLinks() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  const options = {
    root: null,
    rootMargin: '-40% 0px -55% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${id}`
          );
        });
      }
    });
  }, options);

  sections.forEach(section => observer.observe(section));
}


/* ============================================================
   12. SMOOTH SCROLL POLYFILL
   For browsers that don't support CSS scroll-behavior natively.
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navbarH = document.getElementById('navbar').offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - navbarH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
