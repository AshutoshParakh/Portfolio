/* ═══════════════════════════════════════════════════════════════
   ASHUTOSH PARAKH — UI BEHAVIOUR
   ═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ─── 1. NAV SCROLL STATE ────────────────────────────────────
  const nav    = document.getElementById('nav');
  const toggle = document.getElementById('nav-toggle');
  const links  = document.querySelector('.nav__links');

  const onScroll = () => {
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ─── 2. MOBILE MENU TOGGLE ───────────────────────────────────
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const isOpen = links.classList.toggle('mobile-open');
      toggle.classList.toggle('active', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on link click
    links.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => {
        links.classList.remove('mobile-open');
        toggle.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Close on Escape
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && links.classList.contains('mobile-open')) {
        links.classList.remove('mobile-open');
        toggle.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        toggle.focus();
      }
    });
  }

  // ─── 3. REVEAL ON SCROLL ─────────────────────────────────────
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold:  0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealEls.forEach((el, i) => {
      // Cascade delay per siblings
      el.style.transitionDelay = `${i * 40}ms`;
      observer.observe(el);
    });
  } else {
    // Fallback: show all immediately
    revealEls.forEach(el => el.classList.add('in-view'));
  }

  // ─── 4. ACTIVE NAV STATE ─────────────────────────────────────
  const sections   = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav__link[href^="#"]');

  if (sections.length && navLinkEls.length) {
    const sectionObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinkEls.forEach(l => {
              l.classList.toggle(
                'nav__link--active',
                l.getAttribute('href') === `#${id}`
              );
            });
          }
        });
      },
      { threshold: 0.35 }
    );
    sections.forEach(s => sectionObserver.observe(s));
  }

  // ─── 5. PREVENT LAYOUT SHIFT (hero headings) ─────────────────
  // Stagger hero children after fonts load
  function animateHero () {
    const heroItems = document.querySelectorAll('.hero .reveal');
    heroItems.forEach((el, i) => {
      setTimeout(() => el.classList.add('in-view'), 200 + i * 120);
    });
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(animateHero);
  } else {
    window.addEventListener('load', animateHero);
  }

})();
