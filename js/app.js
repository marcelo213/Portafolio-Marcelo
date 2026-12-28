/* ==========================================================================
   MR · Marcelo Robles — Configuración e Interactividad del Portafolio
   Edita tus datos de contacto o foto de perfil aquí en 1 segundo:
   ========================================================================== */

const PORTFOLIO_CONFIG = {
  email: 'marcelo.robles@utp.edu.pe',
  linkedinUrl: 'https://www.linkedin.com/',
  githubUrl: 'https://github.com/marcelo213',
  // Tu foto de perfil real:
  profilePhoto: 'assets/foto-marcelo.png'
};

const ROTATING_ROLES = [
  'Full-Stack Junior con Supabase Auth & PostgreSQL RLS',
  'Automatización de Datos en Python (Excel → JSON)',
  'Interfaces Modernas con HTML5, Tailwind CSS & JS ES6+',
  'Despliegue Continuo en GitHub, Vercel & Netlify'
];

const SHOWCASE_PROJECTS = [
  {
    title: 'La Ciudadela Interior (LMS)',
    sub: 'Supabase Auth · PostgreSQL RLS · 15 clases',
    badge: 'Live en Vercel',
    img: 'assets/preview-ciudadela.png',
    url: 'https://la-ciudadela-interior.vercel.app'
  },
  {
    title: 'Scorpio & Co — Relojes & Joyería',
    sub: 'Python ETL Excel → JSON · Catálogo WhatsApp',
    badge: 'Live en Netlify',
    img: 'assets/preview-scorpio.jpg',
    url: 'https://scorpiojoyeria.netlify.app/'
  },
  {
    title: 'Las Vegas Barber Studio',
    sub: 'Web comercial · Reservas con Google Apps Script',
    badge: 'Live en Web',
    img: 'assets/preview-barberia.jpg',
    url: 'https://las-vegas-barber-studio.ai.studio/'
  },
  {
    title: 'Caos Disco — Supernova 2027',
    sub: 'Embudo 3 pasos · QR escaneable · Pase PNG',
    badge: 'Live en Vercel',
    img: 'assets/preview-caos.png',
    url: 'https://caos-disco-supernova.vercel.app'
  },
  {
    title: 'Calculadora de Marcelo',
    sub: 'Estándar & Científica (12 func.) · Sin eval()',
    badge: 'Live en Vercel',
    img: 'assets/preview-calculadora.png',
    url: 'https://calculadora-de-marcelo.vercel.app'
  }
];

(function () {
  // 1. Sincronizar enlaces y foto de perfil desde PORTFOLIO_CONFIG
  const linkedinLink = document.getElementById('linkedin-link');
  const githubLink = document.getElementById('github-link');
  const cvEmailText = document.getElementById('cv-email-text');

  if (linkedinLink && PORTFOLIO_CONFIG.linkedinUrl) {
    linkedinLink.href = PORTFOLIO_CONFIG.linkedinUrl;
  }
  if (githubLink && PORTFOLIO_CONFIG.githubUrl) {
    githubLink.href = PORTFOLIO_CONFIG.githubUrl;
  }
  if (cvEmailText && PORTFOLIO_CONFIG.email) {
    cvEmailText.textContent = PORTFOLIO_CONFIG.email;
  }
  if (PORTFOLIO_CONFIG.profilePhoto) {
    document.querySelectorAll('.profile-avatar-sync').forEach((img) => {
      img.src = PORTFOLIO_CONFIG.profilePhoto;
    });
  }

  // 2. Rotador animado de especialidades en el Hero
  const roleEl = document.getElementById('rotating-role');
  if (roleEl && ROTATING_ROLES.length > 1) {
    let roleIdx = 0;
    setInterval(() => {
      roleIdx = (roleIdx + 1) % ROTATING_ROLES.length;
      roleEl.classList.remove('role-fade');
      void roleEl.offsetWidth;
      roleEl.textContent = ROTATING_ROLES[roleIdx];
      roleEl.classList.add('role-fade');
    }, 3600);
  }

  // 3. Carrusel dinámico de los 5 proyectos en vivo dentro de la tarjeta del Hero
  const showcaseImg = document.getElementById('showcase-img');
  const showcaseTitle = document.getElementById('showcase-title');
  const showcaseSub = document.getElementById('showcase-sub');
  const showcaseBadge = document.getElementById('showcase-badge');
  const showcaseLink = document.getElementById('showcase-link');
  const showcaseDots = document.getElementById('showcase-dots');

  if (showcaseImg && showcaseDots && SHOWCASE_PROJECTS.length) {
    let currentSlide = 0;
    let slideTimer = null;

    function renderDots() {
      showcaseDots.innerHTML = '';
      SHOWCASE_PROJECTS.forEach((proj, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', `Ver ${proj.title}`);
        dot.setAttribute('aria-selected', String(idx === currentSlide));
        dot.className =
          idx === currentSlide
            ? 'h-2 w-6 rounded-full bg-primary transition-all duration-200 cursor-pointer'
            : 'h-2 w-2 rounded-full bg-outline hover:bg-on-surface-muted transition-all duration-200 cursor-pointer';
        dot.addEventListener('click', () => {
          goToSlide(idx);
          restartAutoSlide();
        });
        showcaseDots.appendChild(dot);
      });
    }

    function goToSlide(idx) {
      currentSlide = idx;
      const item = SHOWCASE_PROJECTS[currentSlide];
      showcaseImg.style.opacity = '0.25';
      setTimeout(() => {
        showcaseImg.src = item.img;
        showcaseImg.alt = item.title;
        if (showcaseTitle) showcaseTitle.textContent = item.title;
        if (showcaseSub) showcaseSub.textContent = item.sub;
        if (showcaseBadge) showcaseBadge.textContent = item.badge;
        if (showcaseLink) showcaseLink.href = item.url;
        showcaseImg.style.opacity = '1';
      }, 150);
      renderDots();
    }

    function restartAutoSlide() {
      clearInterval(slideTimer);
      slideTimer = setInterval(() => {
        goToSlide((currentSlide + 1) % SHOWCASE_PROJECTS.length);
      }, 4000);
    }

    renderDots();
    restartAutoSlide();
  }

  // 4. Menú móvil
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuIcon = document.getElementById('mobile-menu-icon');

  function setMobileMenu(open) {
    if (!mobileMenu || !mobileMenuBtn) return;
    mobileMenu.hidden = !open;
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    if (mobileMenuIcon) mobileMenuIcon.textContent = open ? '✕' : '☰';
  }

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      setMobileMenu(mobileMenu.hidden);
    });
    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });
  }

  // 5. Copiar correo al portapapeles
  const copyBtn = document.getElementById('copy-email-btn');
  const copyLabel = document.getElementById('copy-email-label');

  if (copyBtn && copyLabel) {
    copyBtn.addEventListener('click', () => {
      const email = PORTFOLIO_CONFIG.email;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(() => {});
      }
      copyLabel.textContent = `Copiado: ${email}`;
      setTimeout(() => {
        copyLabel.textContent = 'Copiar correo';
      }, 2400);
    });
  }

  // 6. Formulario de contacto directo (prepara correo real con mailto:)
  const form = document.getElementById('quick-contact-form');
  const feedback = document.getElementById('form-feedback');

  if (form && feedback) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = (document.getElementById('contact-name')?.value || '').trim();
      const senderEmail = (document.getElementById('contact-email')?.value || '').trim();
      const message = (document.getElementById('contact-msg')?.value || '').trim();

      if (!name || !senderEmail || !message) return;

      const subject = encodeURIComponent(`Contacto desde Portafolio — ${name}`);
      const body = encodeURIComponent(`Hola Marcelo,\n\nSoy ${name} (${senderEmail}).\n\n${message}`);
      const mailtoHref = `mailto:${PORTFOLIO_CONFIG.email}?subject=${subject}&body=${body}`;

      feedback.textContent = 'Abriendo tu cliente de correo... ¡Gracias por escribir!';
      feedback.classList.remove('hidden');
      window.location.href = mailtoHref;
      form.reset();
    });
  }

  // 7. Modal de CV + Imprimir / Guardar PDF
  const modal = document.getElementById('cv-modal');
  const openBtn = document.getElementById('open-cv-btn');
  const closeBtn = document.getElementById('close-cv-btn');
  const closeConfirm = document.getElementById('close-cv-confirm');
  const printCvBtn = document.getElementById('print-cv-btn');

  function openModal() {
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  if (openBtn) openBtn.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (closeConfirm) closeConfirm.addEventListener('click', closeModal);

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });

  if (printCvBtn) {
    printCvBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // 8. Barra superior de progreso de lectura
  const scrollBar = document.getElementById('scroll-progress');
  if (scrollBar) {
    window.addEventListener(
      'scroll',
      () => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
        scrollBar.style.width = `${pct}%`;
      },
      { passive: true }
    );
  }

  // 9. Filtros interactivos por categoría de proyectos
  const filterBtns = document.querySelectorAll('.project-filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  if (filterBtns.length && projectCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter') || 'all';

        filterBtns.forEach((b) => {
          const active = b === btn;
          b.setAttribute('aria-selected', String(active));
          b.className = active
            ? 'project-filter-btn px-3.5 py-1.5 rounded-full bg-primary text-on-primary font-code text-xs font-medium transition-colors cursor-pointer'
            : 'project-filter-btn px-3.5 py-1.5 rounded-full bg-surface-container border border-outline-variant text-on-surface-muted hover:text-on-surface hover:border-outline font-code text-xs transition-colors cursor-pointer';
        });

        projectCards.forEach((card) => {
          const tags = (card.getAttribute('data-tags') || '').split(/\s+/);
          const show = filter === 'all' || tags.includes(filter);
          card.hidden = !show;
        });

        // Ocultar filas que queden vacías al filtrar
        const rows = new Set(Array.from(projectCards).map((c) => c.parentElement));
        rows.forEach((row) => {
          if (!row) return;
          const anyVisible = Array.from(row.querySelectorAll(':scope > .project-card')).some((c) => !c.hidden);
          row.hidden = !anyVisible;
        });
      });
    });
  }
})();
