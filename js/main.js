// ============================================================
// SÉRÉNITÉ KINÉ — JavaScript partagé
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- Barre de progression scroll ----
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    const updateProgress = () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = total > 0 ? `${(scrolled / total) * 100}%` : '0%';
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
  }

  // ---- Effet scroll sur le header ----
  const header = document.getElementById('main-header');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 24) {
        header.style.backgroundColor = 'rgba(218,215,205,0.96)';
        header.classList.add('shadow-md');
        header.classList.remove('shadow-sm');
      } else {
        header.style.backgroundColor = 'rgba(218,215,205,0.7)';
        header.classList.remove('shadow-md');
        header.classList.add('shadow-sm');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ---- Menu mobile ----
  const menuBtn  = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon   = menuBtn?.querySelector('.material-symbols-outlined');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      if (menuIcon) menuIcon.textContent = isOpen ? 'close' : 'menu';
    });
    // Fermer au clic sur un lien
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        if (menuIcon) menuIcon.textContent = 'menu';
      });
    });
  }

  // ---- Scroll Reveal (IntersectionObserver) ----
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
    .forEach(el => revealObserver.observe(el));

  // ---- Compteurs animés ----
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target   = parseInt(el.dataset.count, 10);
      const suffix   = el.dataset.suffix || '';
      const duration = 1600;
      const start    = performance.now();
      const tick = (now) => {
        const elapsed  = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased    = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      countObserver.unobserve(el);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(el => countObserver.observe(el));

  // ---- Lignes de stat ----
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('filled');
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-line').forEach(el => statObserver.observe(el));

  // ---- Parallaxe image héro ----
  const parallaxImg = document.querySelector('.parallax-img');
  if (parallaxImg) {
    window.addEventListener('scroll', () => {
      parallaxImg.style.transform = `translateY(${window.scrollY * 0.12}px)`;
    }, { passive: true });
  }

  // ---- Smooth scroll ancres internes ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ---- Slots de réservation (contact.html) ----
  document.querySelectorAll('.time-slot').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.time-slot').forEach(b => {
        b.classList.remove('border-[#588157]', 'bg-primary-fixed/10', 'text-primary');
        b.classList.add('border-[#DAD7CD]');
      });
      this.classList.remove('border-[#DAD7CD]');
      this.classList.add('border-[#588157]', 'bg-primary-fixed/10', 'text-primary');
    });
  });

  // ---- Sélection praticien (contact.html) ----
  document.querySelectorAll('.practitioner-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.practitioner-btn').forEach(b => {
        b.classList.remove('border-[#588157]', 'bg-primary-fixed/10');
        b.classList.add('border-[#DAD7CD]');
      });
      this.classList.remove('border-[#DAD7CD]');
      this.classList.add('border-[#588157]', 'bg-primary-fixed/10');
    });
  });
});
