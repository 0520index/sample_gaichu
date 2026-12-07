// Hamburger Menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const menuOverlay = document.getElementById('menuOverlay');
const menuClose = document.getElementById('menuClose');
const floatingCta = document.querySelector('.floating-cta');

function openMenu() {
  hamburger.classList.add('open');
  mobileMenu.classList.add('open');
  menuOverlay.classList.add('open');
  document.body.classList.add('menu-open');
  document.body.style.overflow = 'hidden';
}
function closeMenu() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
  menuOverlay.classList.remove('open');
  document.body.classList.remove('menu-open');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  mobileMenu.classList.contains('open') ? closeMenu() : openMenu();
});
menuClose.addEventListener('click', closeMenu);
menuOverlay.addEventListener('click', closeMenu);

// Close menu on nav link click
mobileMenu.querySelectorAll('nav a').forEach(a => {
  a.addEventListener('click', closeMenu);
});

// FAQ Accordion
document.querySelectorAll('.faq-question').forEach(q => {
  q.addEventListener('click', () => {
    const answer = q.nextElementSibling;
    const isOpen = q.classList.contains('open');

    document.querySelectorAll('.faq-question.open').forEach(oq => {
      oq.classList.remove('open');
      oq.nextElementSibling.classList.remove('open');
    });

    if (!isOpen) {
      q.classList.add('open');
      answer.classList.add('open');
    }
  });
});

// confirm.php / lp-confirm.php が要求する判定用フィールド
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('form[action*="confirm.php"]').forEach(form => {
    if (form.querySelector('input[name="human_token"]')) return;

    const honeypot = document.createElement('input');
    honeypot.type = 'text';
    honeypot.name = 'hp_field';
    honeypot.value = '';
    honeypot.autocomplete = 'off';
    honeypot.tabIndex = -1;
    honeypot.setAttribute('aria-hidden', 'true');
    honeypot.style.position = 'absolute';
    honeypot.style.left = '-9999px';
    honeypot.style.width = '1px';
    honeypot.style.height = '1px';
    honeypot.style.overflow = 'hidden';
    form.appendChild(honeypot);

    const humanToken = document.createElement('input');
    humanToken.type = 'hidden';
    humanToken.name = 'human_token';
    humanToken.value = 'verified';
    form.appendChild(humanToken);
  });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// SP floating CTA: hide only while hero fills much of the screen,
// show earlier once the hero has been scrolled partway
(function () {
  const mq = window.matchMedia('(max-width: 768px)');
  const hero = document.querySelector('.hero--composed');
  let lastY = window.scrollY || 0;
  let ticking = false;
  let heroBlocking = true;
  let wasBlocking = true;
  const THRESHOLD = 8;

  function setHidden(hidden) {
    if (!mq.matches || document.body.classList.contains('menu-open')) {
      floatingCta?.classList.remove('is-hidden');
      return;
    }
    floatingCta?.classList.toggle('is-hidden', hidden);
  }

  function update() {
    const y = window.scrollY || 0;
    const delta = y - lastY;

    if (heroBlocking) {
      setHidden(true);
    } else if (wasBlocking && !heroBlocking) {
      // Just cleared the hero zone → show CTA immediately
      setHidden(false);
    } else if (delta > THRESHOLD) {
      setHidden(true);
    } else if (delta < -THRESHOLD) {
      setHidden(false);
    }

    wasBlocking = heroBlocking;
    lastY = y;
    ticking = false;
  }

  if (hero && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(([entry]) => {
      // Hide CTA only while ~80%+ of the hero is still on screen
      heroBlocking = entry.isIntersecting && entry.intersectionRatio >= 0.8;
      update();
    }, {
      root: null,
      threshold: [0, 0.2, 0.4, 0.6, 0.8, 0.9, 1]
    });
    io.observe(hero);
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });

  mq.addEventListener?.('change', () => {
    if (!mq.matches) {
      setHidden(false);
      return;
    }
    update();
  });

  update();
})();
