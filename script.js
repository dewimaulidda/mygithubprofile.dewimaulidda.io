// script.js
// Fungsi: toggle menu mobile, smooth scrolling (dengan highlight), reveal on scroll, copy email, contact form -> mailto, toast

document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.getElementById('navLinks');
  const navLinkItems = document.querySelectorAll('.nav-link');
  const copyEmailBtn = document.getElementById('copy-email');
  const email = 'dewimaulidda.085150001218@gmail.com';
  const yearEl = document.getElementById('year');
  const contactForm = document.getElementById('contactForm');
  const mailtoBtn = document.getElementById('mailto-me');
  const toast = document.getElementById('toast');

  // Tahun saat ini
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Toggle mobile nav
  navToggle?.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navLinks.classList.toggle('show');
  });

  // Close mobile nav when link clicked
  navLinkItems.forEach(a => {
    a.addEventListener('click', (e) => {
      // smooth scroll handled by browser; close menu on mobile
      navLinks.classList.remove('show');
      navToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // Highlight active nav link while scrolling
  const sections = document.querySelectorAll('main section[id]');
  const observerOptions = { root: null, rootMargin: '0px 0px -30% 0px', threshold: 0 };
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.id;
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (entry.isIntersecting) {
        document.querySelectorAll('.nav-link').forEach(n => n.classList.remove('active'));
        link?.classList.add('active');
      }
    });
  }, observerOptions);
  sections.forEach(s => sectionObserver.observe(s));

  // Reveal on scroll for elements with class 'reveal'
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(r => revealObserver.observe(r));

  // Copy email
  copyEmailBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email);
      showToast('Email disalin ke clipboard');
    } catch (err) {
      // fallback: select prompt
      const textarea = document.createElement('textarea');
      textarea.value = email;
      document.body.appendChild(textarea);
      textarea.select();
      try { document.execCommand('copy'); showToast('Email disalin ke clipboard'); }
      catch (e) { showToast('Gagal menyalin, silakan salin manual'); }
      document.body.removeChild(textarea);
    }
  });

  // Contact form: open default mail client with isi pesan
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = encodeURIComponent(form.name.value.trim());
    const from = encodeURIComponent(form.email.value.trim());
    const message = encodeURIComponent(form.message.value.trim());
    const subject = encodeURIComponent(`Pesan dari ${name}`);
    const body = encodeURIComponent(`Nama: ${name}\nEmail pengirim: ${from}\n\nPesan:\n${decodeURIComponent(message)}`);
    // mailto with subject & body
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    showToast('Membuka aplikasi email Anda...');
    form.reset();
  });

  // Tombol buka di email (mailto)
  mailtoBtn?.addEventListener('click', () => {
    window.location.href = `mailto:${email}`;
  });

  // Toast helper
  function showToast(text, ms = 2200) {
    if (!toast) return;
    toast.textContent = text;
    toast.hidden = false;
    toast.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      toast.classList.remove('show');
      // hide after transition
      setTimeout(() => toast.hidden = true, 220);
    }, ms);
  }

  // Small accessibility: close mobile menu on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      navLinks.classList.remove('show');
      navToggle?.setAttribute('aria-expanded', 'false');
    }
  });

  // Smooth scroll polyfill for older browsers (optional, basic)
  // Modern browsers already support scroll-behavior: smooth in CSS.

});