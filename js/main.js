/* ═══════════════════════════════════════════════════════
   Vienna Pet Spaw — Main JS
═══════════════════════════════════════════════════════ */

/* ─── Navbar scroll ───────────────────────────────────── */
const navbar = document.getElementById('navbar');
const onScroll = () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ─── Mobile menu ─────────────────────────────────────── */
const burger     = document.getElementById('burger');
const mobileMenu = document.getElementById('mobile-menu');

burger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  burger.classList.toggle('open', isOpen);
  burger.setAttribute('aria-expanded', isOpen);
});

function closeMobile() {
  mobileMenu.classList.remove('open');
  burger.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
}

/* ─── Scroll reveal ──────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);
revealEls.forEach(el => revealObs.observe(el));

/* ─── Tab switching ───────────────────────────────────── */
function switchTab(btn, id) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('tab-' + id).classList.add('active');
}

/* ─── Booking modal ───────────────────────────────────── */
const overlay  = document.getElementById('modal-overlay');
const step1    = document.getElementById('modal-step-1');
const step2    = document.getElementById('modal-step-2');
const svcInput = document.getElementById('service-type');
const form     = document.getElementById('booking-form');
const success  = document.getElementById('booking-success');
const submitBtn = document.getElementById('submit-btn');

const svcLabels = {
  waitlist:     { eyebrow: 'Grooming Waitlist',      title: 'Join our waitlist' },
  bath:         { eyebrow: 'Spaw Bath / Nail Trim',  title: 'Book a bath or nail trim' },
  consultation: { eyebrow: 'Coat Consultation',      title: 'Book a Coat Consultation' },
};

function openModal(service) {
  resetModal();
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  if (service) {
    selectService(service);
  }
  overlay.querySelector('.modal__close').focus();
}

function closeModal() {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

function handleOverlayClick(e) {
  if (e.target === overlay) closeModal();
}

function selectService(type) {
  svcInput.value = type;
  const labels = svcLabels[type] || { eyebrow: 'Vienna Pet Spaw', title: 'Tell us about you & your pup' };
  document.getElementById('form-eyebrow').textContent = labels.eyebrow;
  document.getElementById('form-title').textContent   = labels.title;
  step1.classList.add('modal__step--hidden');
  step2.classList.remove('modal__step--hidden');
  document.getElementById('f-name').focus();
}

function goBack() {
  step2.classList.add('modal__step--hidden');
  step1.classList.remove('modal__step--hidden');
}

function resetModal() {
  form.reset();
  form.style.display = '';
  success.classList.remove('show');
  submitBtn.classList.remove('loading');
  submitBtn.textContent = 'Send Request →';
  step1.classList.remove('modal__step--hidden');
  step2.classList.add('modal__step--hidden');
}

function submitBooking(e) {
  e.preventDefault();

  // Basic validation
  let valid = true;
  ['f-name', 'f-email', 'f-dog'].forEach(id => {
    const el = document.getElementById(id);
    el.classList.remove('error');
    if (!el.value.trim()) {
      el.classList.add('error');
      valid = false;
    }
  });
  const emailEl = document.getElementById('f-email');
  if (emailEl.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value)) {
    emailEl.classList.add('error');
    valid = false;
  }
  if (!valid) {
    document.querySelector('.error').focus();
    return;
  }

  // Show loading
  submitBtn.classList.add('loading');
  submitBtn.textContent = 'Sending…';

  // Simulate async (no real backend — placeholder)
  setTimeout(() => {
    form.style.display = 'none';
    success.classList.add('show');
  }, 900);
}

/* ─── Escape key closes modal ───────────────────────── */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && overlay.classList.contains('open')) closeModal();
});

/* ─── Focus trap in modal ────────────────────────────── */
overlay.addEventListener('keydown', e => {
  if (e.key !== 'Tab') return;
  const focusable = overlay.querySelectorAll(
    'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), a[href], select:not([disabled]), [tabindex]:not([tabindex="-1"])'
  );
  const visible = Array.from(focusable).filter(el => !el.closest('.modal__step--hidden') && !el.closest('[style*="display: none"]'));
  if (!visible.length) return;
  const first = visible[0];
  const last  = visible[visible.length - 1];
  if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
  else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
});
