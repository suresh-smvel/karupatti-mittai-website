/* =============================================
   Karupatti Mittai - Main JavaScript
   VJS Food Industries
   ============================================= */

/* ----- WhatsApp Order Link ----- */
const WA_NUMBER  = '917305448343';
const WA_MESSAGE = 'Hello, I want to order Karupatti Mittai chocolates';
const WA_LINK    = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_MESSAGE)}`;

/* =============================================
   1. NAVBAR — scroll effect + mobile toggle
   ============================================= */
(function initNavbar() {
  const navbar    = document.querySelector('.navbar');
  const toggle    = document.querySelector('.nav-toggle');
  const navLinks  = document.querySelector('.nav-links');

  if (!navbar) return;

  /* Scroll: add/remove .scrolled class */
  function handleScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run once on load

  /* Mobile hamburger toggle */
  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      toggle.classList.toggle('open');
      navLinks.classList.toggle('open');
    });

    /* Close menu when a nav link is clicked */
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  /* Mark active link based on current page filename */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  navbar.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href && (href === currentPage || (currentPage === '' && href === 'index.html'))) {
      link.classList.add('active');
    }
  });
})();

/* =============================================
   2. ORDER NOW — attach WhatsApp link to all
      "Order Now" / "order-now" buttons
   ============================================= */
(function attachOrderButtons() {
  /* All elements with class .order-now or data-action="order" */
  document.querySelectorAll('.order-now, [data-action="order"]').forEach(el => {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      window.open(WA_LINK, '_blank', 'noopener,noreferrer');
    });
    /* Also set href for <a> tags so right-click works */
    if (el.tagName === 'A') {
      el.setAttribute('href', WA_LINK);
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    }
  });
})();

/* =============================================
   3. SCROLL ANIMATION — fade-up & stagger
   ============================================= */
(function initScrollAnimations() {
  const targets = document.querySelectorAll('.fade-up, .stagger');
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // animate only once
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach(el => observer.observe(el));
})();

/* =============================================
   4. SMOOTH SCROLL for anchor links
   ============================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* =============================================
   5. CONTACT FORM — handle submission
   ============================================= */
(function initContactForm() {
  const form = document.querySelector('#contactForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name    = document.querySelector('#name').value.trim();
    const phone   = document.querySelector('#phone').value.trim();
    const message = document.querySelector('#message').value.trim();

    /* Basic validation */
    if (!name || !phone || !message) {
      showToast('⚠️ Please fill in all fields.', true);
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      showToast('⚠️ Please enter a valid 10-digit phone number.', true);
      return;
    }

    /* Build WhatsApp message with form data */
    const wa_msg = `Hello, I'm ${name} (${phone}).\n\n${message}\n\n— Karupatti Mittai Enquiry`;
    const wa_url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(wa_msg)}`;

    showToast('✅ Redirecting to WhatsApp…');
    setTimeout(() => {
      window.open(wa_url, '_blank', 'noopener,noreferrer');
      form.reset();
    }, 1000);
  });
})();

/* =============================================
   6. PRODUCT SELECTOR (Product Details page)
   ============================================= */
(function initProductSelector() {
  const btns    = document.querySelectorAll('.selector-btn');
  const panels  = document.querySelectorAll('.product-panel');

  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', function () {
      const target = this.dataset.target;

      /* Toggle button active state */
      btns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');

      /* Show corresponding panel */
      panels.forEach(panel => {
        if (panel.id === target) {
          panel.style.display = 'block';
          panel.classList.add('fade-up', 'visible');
        } else {
          panel.style.display = 'none';
        }
      });
    });
  });
})();

/* =============================================
   7. TOAST notification helper
   ============================================= */
function showToast(message, isError = false) {
  /* Remove existing toast if present */
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  if (isError) toast.style.background = '#8B2020';
  toast.textContent = message;
  document.body.appendChild(toast);

  /* Trigger animation */
  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('show'));
  });

  /* Auto-remove after 3.5 seconds */
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

/* =============================================
   8. WhatsApp floating button — attach link
   ============================================= */
(function initFloatingWA() {
  const btn = document.querySelector('.whatsapp-btn');
  if (btn) {
    btn.setAttribute('href', WA_LINK);
    btn.setAttribute('target', '_blank');
    btn.setAttribute('rel', 'noopener noreferrer');
  }
})();

/* =============================================
   9. Testimonials — simple auto-scroll
      (only applies on mobile where 1-column)
   ============================================= */
(function initTestimonialHighlight() {
  const cards = document.querySelectorAll('.testimonial-card');
  if (!cards.length) return;

  let current = 0;
  function cycleHighlight() {
    cards.forEach(c => c.style.opacity = '0.85');
    cards[current].style.opacity = '1';
    cards[current].style.transform = 'translateY(-4px)';
    setTimeout(() => {
      cards[current].style.transform = '';
    }, 400);
    current = (current + 1) % cards.length;
  }
  /* Run every 3 seconds */
  setInterval(cycleHighlight, 3000);
  cycleHighlight();
})();
