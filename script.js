const EXTERNAL_CONFIG = window.CATARSYS_CONFIG || {};

const CONFIG = {
  // Endpoint de tu API para recibir los mensajes del formulario de contacto.
  contactApiUrl: 'https://api.catarsysdev.com/landing_msg',
  turnstileSiteKey: EXTERNAL_CONFIG.turnstileSiteKey || '',
  turnstileTheme: EXTERNAL_CONFIG.turnstileTheme || 'auto',
  turnstileSize: EXTERNAL_CONFIG.turnstileSize || 'flexible',
  carouselIntervalMs: 3000,
  whatsappNumber: '50246249172',
  whatsappMessage: 'Hola, me interesa conocer más sobre los servicios de CatarSys Automatización.',
  heroImages: [
    { src: 'assets/hero-1.svg', alt: 'Automatización inteligente' },
    { src: 'assets/hero-2.svg', alt: 'Aplicaciones web y móviles' },
    { src: 'assets/hero-3.svg', alt: 'Integraciones empresariales' },
    { src: 'assets/hero-4.svg', alt: 'Analítica útil' },
    { src: 'assets/hero-5.svg', alt: 'Escalabilidad real' }
  ],
  services: [
    {
      icon: 'layout-dashboard',
      title: 'Desarrollo web empresarial',
      description:
        'Sistemas administrativos, dashboards, portales internos, plataformas de gestión y soluciones personalizadas para operación empresarial.',
      bullets: ['Portales internos y externos', 'Dashboards ejecutivos', 'Flujos administrativos', 'Arquitectura escalable']
    },
    {
      icon: 'smartphone',
      title: 'Aplicaciones móviles',
      description:
        'Apps para Android y iOS orientadas a operaciones, seguimiento, reportes, comunicación interna y servicios al cliente.',
      bullets: ['Apps corporativas', 'Operación en campo', 'Seguimiento y reportes', 'Experiencia móvil clara']
    },
    {
      icon: 'workflow',
      title: 'Integración de procesos',
      description:
        'Conectamos plataformas, APIs, servicios de terceros y sistemas internos para automatizar flujos y reducir trabajo manual.',
      bullets: ['Integración con APIs', 'Sistemas legados', 'Webhooks y eventos', 'Reducción de tareas manuales']
    },
    {
      icon: 'bar-chart',
      title: 'Automatización y analítica',
      description:
        'Automatizamos tareas críticas y construimos herramientas que convierten datos operativos en información útil para la toma de decisiones.',
      bullets: ['Automatización operativa', 'KPIs y métricas', 'Analítica de negocio', 'Monitoreo y trazabilidad']
    },
    {
      icon: 'code',
      title: 'Software a la medida',
      description:
        'Soluciones diseñadas según la realidad del cliente, no plantillas genéricas que obligan a adaptar el negocio.',
      bullets: ['Diseño funcional', 'Procesos reales', 'Escenarios personalizados', 'Continuidad evolutiva']
    },
    {
      icon: 'monitor',
      title: 'Aplicaciones web corporativas',
      description:
        'Interfaces claras y profesionales orientadas a operación, administración, seguimiento y toma de decisiones.',
      bullets: ['UX orientada a negocio', 'Acceso por roles', 'Módulos escalables', 'Listas para nube']
    },
    {
      icon: 'plug',
      title: 'APIs empresariales',
      description:
        'Servicios backend para conectar canales digitales, automatizar acciones y estandarizar el flujo de datos.',
      bullets: ['REST APIs', 'Seguridad y autenticación', 'Integración multi-sistema', 'Preparado para terceros']
    },
    {
      icon: 'message-circle',
      title: 'Mensajería con WhatsApp',
      description:
        'Integración con WhatsApp Business Platform para notificaciones, recordatorios, enlaces y comunicación operativa.',
      bullets: ['Invitaciones', 'Recordatorios', 'Confirmaciones', 'Seguimiento por API y webhooks']
    },
    {
      icon: 'cloud',
      title: 'Migración e implementación en la nube',
      description:
        'Implementamos y migramos sistemas, servicios y datos a infraestructuras cloud para modernizar operaciones y mejorar disponibilidad.',
      bullets: ['Migración de sistemas y bases de datos', 'Despliegues en AWS y GCP', 'Respaldo, seguridad y continuidad', 'Arquitecturas listas para escalar']
    }
  ],
  useCases: [
    'Envío de invitaciones a encuestas',
    'Recordatorios automatizados',
    'Confirmación de recepción de mensajes',
    'Comunicación masiva controlada',
    'Integración con plataformas web internas',
    'Seguimiento de estados mediante API y webhooks'
  ],
  clientLogos: [
    'assets/client-1.svg',
    'assets/client-2.svg',
    'assets/client-3.svg',

  ],
  systems: [
    {
      icon: 'smartphone',
      name: 'MSSchool App',
      image: 'assets/system-msschool.svg',
      description:
        'Aplicación móvil orientada al ecosistema escolar, con comunicación, consulta de información académica y herramientas para acompañar la operación educativa.',
      tags: ['Android', 'iOS', 'App móvil', 'Operación escolar'],
      bullets: ['Consulta de información académica', 'Comunicación y seguimiento', 'Experiencia móvil clara para usuarios finales'],
      links: [
        { label: 'App Store', url: 'https://apps.apple.com/us/app/msschoolapp/id6670699054', primary: true, icon: 'apple' },
        { label: 'Play Store', url: 'https://play.google.com/store/search?q=msschool%20app&c=apps&hl=es_419', icon: 'android' }
      ]
    },
    {
      icon: 'bar-chart',
      name: 'Justlink360',
      image: 'assets/system-justlink.svg',
      description:
        'Plataforma de clima organizacional y gestión relacionada, con medición, dashboards, procesos de seguimiento y herramientas para apoyar decisiones internas.',
      tags: ['Web', 'Dashboards', 'Clima laboral', 'Analítica'],
      bullets: ['Gestión de encuestas y medición', 'Tableros con resultados', 'Procesos internos y comunicación operativa'],
      links: [
        { label: 'Ver demo', url: 'https://justlink360.net', primary: true },
        { label: 'Sitio corporativo', url: 'https://example.com/justlink360-demo' }
      ]
    },
    {
      icon: 'server',
      name: 'Sistema de clínicas oftalmológicas',
      image: 'assets/system-clinicas.svg',
      description:
        'Solución de gestión para clínicas, orientada a control operativo, seguimiento de pacientes, entregas y administración de procesos críticos.',
      tags: ['Web', 'Clínicas', 'Gestión', 'Operación'],
      bullets: ['Control operativo', 'Seguimiento de expedientes', 'Flujos internos y trazabilidad'],
      links: [
        { label: 'Ver demo', url: 'https://example.com/demo-clinicas', primary: true },
        { label: 'Solicitar acceso', url: '#contacto' }
      ]
    }
  ]
};

const ICONS = {
  android:
    '<path d="M8 9V7a4 4 0 0 1 8 0v2"></path><rect width="10" height="9" x="7" y="9" rx="2"></rect><path d="M9 18v3"></path><path d="M15 18v3"></path><path d="M5 11v5"></path><path d="M19 11v5"></path><path d="m9 4-1.5-2"></path><path d="M15 4 16.5 2"></path><path d="M10 13h.01"></path><path d="M14 13h.01"></path>',
  apple:
    '<path d="M14.5 5.5c.7-1.1 1-2.3.9-3.5-1.1.1-2.4.8-3.2 1.8-.7.9-1.1 2.2-1 3.4 1.2.1 2.4-.6 3.3-1.7Z"></path><path d="M17.7 12.8c0-3 2.5-4.5 2.6-4.6-1.4-2-3.6-2.3-4.4-2.3-1.8-.2-3.6 1.1-4.5 1.1-.9 0-2.3-1.1-3.8-1.1-2 0-3.8 1.2-4.8 2.9-2 3.4-.5 8.5 1.4 11.2 1 1.3 2 2.8 3.4 2.8 1.4-.1 2-.9 3.8-.9 1.8 0 2.3.9 3.8.9 1.5 0 2.5-1.3 3.4-2.6 1.1-1.5 1.5-3 1.6-3.1-.1-.1-2.5-1-2.5-4.3Z"></path>',
  'arrow-right': '<path d="M5 12h14"></path><path d="m13 5 7 7-7 7"></path>',
  'bar-chart': '<path d="M3 3v18h18"></path><path d="M8 17V9"></path><path d="M13 17V5"></path><path d="M18 17v-6"></path>',
  'check-circle': '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><path d="m9 11 3 3L22 4"></path>',
  'chevron-left': '<path d="m15 18-6-6 6-6"></path>',
  'chevron-right': '<path d="m9 18 6-6-6-6"></path>',
  cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path>',
  code: '<path d="m16 18 6-6-6-6"></path><path d="m8 6-6 6 6 6"></path><path d="m14 4-4 16"></path>',
  devices: '<rect width="14" height="10" x="2" y="4" rx="2"></rect><rect width="8" height="14" x="14" y="8" rx="2"></rect><path d="M6 18h4"></path>',
  'external-link': '<path d="M15 3h6v6"></path><path d="M10 14 21 3"></path><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>',
  'layout-dashboard': '<rect width="7" height="9" x="3" y="3" rx="1"></rect><rect width="7" height="5" x="14" y="3" rx="1"></rect><rect width="7" height="9" x="14" y="12" rx="1"></rect><rect width="7" height="5" x="3" y="16" rx="1"></rect>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-10 6L2 7"></path>',
  'message-circle': '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-4-.94L3 21l2.1-4.74A8.3 8.3 0 0 1 4 11.5a8.5 8.5 0 0 1 17 0Z"></path>',
  monitor: '<rect width="20" height="14" x="2" y="3" rx="2"></rect><path d="M8 21h8"></path><path d="M12 17v4"></path>',
  moon: '<path d="M20.7 14.5A8.5 8.5 0 0 1 9.5 3.3 8.5 8.5 0 1 0 20.7 14.5Z"></path>',
  plug: '<path d="M12 22v-5"></path><path d="M9 8V2"></path><path d="M15 8V2"></path><path d="M6 8h12v4a6 6 0 0 1-12 0Z"></path>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"></path><path d="M22 2 11 13"></path>',
  server: '<rect width="20" height="8" x="2" y="2" rx="2"></rect><rect width="20" height="8" x="2" y="14" rx="2"></rect><path d="M6 6h.01"></path><path d="M6 18h.01"></path>',
  'shield-check': '<path d="M20 13c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V5l8-3 8 3Z"></path><path d="m9 12 2 2 4-5"></path>',
  smartphone: '<rect width="14" height="20" x="5" y="2" rx="2"></rect><path d="M12 18h.01"></path>',
  sparkles: '<path d="m12 3 1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7Z"></path><path d="M19 15v4"></path><path d="M21 17h-4"></path><path d="M5 3v4"></path><path d="M7 5H3"></path>',
  sun: '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path>',
  target: '<circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle>',
  'trending-up': '<path d="m22 7-8.5 8.5-5-5L2 17"></path><path d="M16 7h6v6"></path>',
  workflow: '<rect width="8" height="8" x="3" y="3" rx="2"></rect><rect width="8" height="8" x="13" y="13" rx="2"></rect><path d="M7 11v4a2 2 0 0 0 2 2h4"></path>',
  'zoom-in': '<circle cx="11" cy="11" r="8"></circle><line x1="21" x2="16.65" y1="21" y2="16.65"></line><line x1="11" x2="11" y1="8" y2="14"></line><line x1="8" x2="14" y1="11" y2="11"></line>',
  x: '<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>'
};

function svg(name) {
  const paths = ICONS[name] || ICONS.sparkles;
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths}</svg>`;
}

function icon(name, className = 'icon') {
  return `<span class="${className}" aria-hidden="true">${svg(name)}</span>`;
}

function setIconElement(element, name) {
  element.innerHTML = svg(name);
  element.removeAttribute('data-icon');
}

function hydrateStaticIcons() {
  document.querySelectorAll('.icon[data-icon]').forEach((element) => {
    setIconElement(element, element.dataset.icon);
  });
}

function updateThemeToggleIcon() {
  const iconElement = document.querySelector('#themeToggle .theme-toggle-icon');
  const textElement = document.querySelector('#themeToggle .theme-toggle-text');
  const isDark = document.body.classList.contains('dark');

  if (iconElement) setIconElement(iconElement, isDark ? 'sun' : 'moon');
  if (textElement) textElement.textContent = isDark ? 'Claro' : 'Oscuro';
  if (themeToggle) {
    themeToggle.setAttribute('aria-label', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  }
}

const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('catarsys-theme');

if (savedTheme === 'dark') {
  document.body.classList.add('dark');
}

updateThemeToggleIcon();

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('catarsys-theme', isDark ? 'dark' : 'light');
    updateThemeToggleIcon();
  });
}

function renderServices() {
  const grid = document.getElementById('servicesGrid');
  if (!grid) return;

  grid.innerHTML = CONFIG.services
    .map(
      (service, index) => `
        <article class="service-card reveal">
          <div class="service-card-top">
            ${icon(service.icon, 'service-icon icon')}
            <span class="service-index">${String(index + 1).padStart(2, '0')}</span>
          </div>
          <h3>${service.title}</h3>
          <p>${service.description}</p>
          <ul>
            ${service.bullets.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </article>
      `
    )
    .join('');
}

function renderSystems() {
  const grid = document.getElementById('systemsGrid');
  if (!grid) return;

  grid.innerHTML = CONFIG.systems
    .map(
      (system) => `
        <article class="system-card reveal">
          <button type="button" class="system-shot-btn" data-image="${system.image}" data-name="${system.name}" aria-label="Ampliar captura de ${system.name}">
            <img class="system-shot" src="${system.image}" alt="Captura de pantalla de ${system.name}" />
            <span class="system-shot-zoom">${icon('zoom-in', 'icon')}</span>
          </button>
          <div class="system-content">
            <div class="system-meta">
              ${icon(system.icon, 'system-icon icon')}
              <span class="eyebrow small">Sistema</span>
            </div>
            <h3>${system.name}</h3>
            <p>${system.description}</p>
            <div class="system-tags">
              ${system.tags.map((tag) => `<span>${tag}</span>`).join('')}
            </div>
            <ul>
              ${system.bullets.map((item) => `<li>${item}</li>`).join('')}
            </ul>
            <div class="system-actions">
              ${system.links
                .map(
                  (link) => `
                    <a class="${link.primary ? 'primary-link' : ''} ${link.icon ? 'store-link' : ''}" href="${link.url}" target="_blank" rel="noopener noreferrer">
                      ${link.icon ? icon(link.icon, 'link-icon store-platform-icon icon') : ''}
                      ${link.label}
                      ${link.icon ? '' : icon(link.primary ? 'arrow-right' : 'external-link', 'link-icon icon')}
                    </a>
                  `
                )
                .join('')}
            </div>
          </div>
        </article>
      `
    )
    .join('');
}

function renderUseCases() {
  const list = document.getElementById('useCasesList');
  if (!list) return;
  list.innerHTML = CONFIG.useCases
    .map((item) => `<li>${icon('check-circle', 'list-icon icon')}<span>${item}</span></li>`)
    .join('');
}

function renderClientLogos() {
  const trackA = document.getElementById('logoTrackA');
  const trackB = document.getElementById('logoTrackB');
  if (!trackA || !trackB) return;

  const markup = CONFIG.clientLogos
    .map(
      (logo, index) => `
        <div class="logo-item">
          <img src="${logo}" alt="Logo cliente ${index + 1}" loading="lazy" />
        </div>
      `
    )
    .join('');

  trackA.innerHTML = markup;
  trackB.innerHTML = markup;
}

function initCarousel() {
  const track = document.getElementById('carouselTrack');
  const dotsContainer = document.getElementById('carouselDots');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  if (!track || !dotsContainer || !prevBtn || !nextBtn) return;
  const carousel = track.closest('.carousel');

  track.innerHTML = CONFIG.heroImages
    .map(
      (image) => `
        <div class="carousel-slide">
          <img src="${image.src}" alt="${image.alt}" />
        </div>
      `
    )
    .join('');

  dotsContainer.innerHTML = CONFIG.heroImages
    .map((_, index) => `<button type="button" aria-label="Ir a la imagen ${index + 1}"></button>`)
    .join('');

  const dots = Array.from(dotsContainer.querySelectorAll('button'));
  let currentIndex = 0;
  let intervalId;

  const updateCarousel = () => {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === currentIndex);
    });
  };

  const goTo = (index) => {
    currentIndex = (index + CONFIG.heroImages.length) % CONFIG.heroImages.length;
    updateCarousel();
  };

  prevBtn.addEventListener('click', () => goTo(currentIndex - 1));
  nextBtn.addEventListener('click', () => goTo(currentIndex + 1));
  dots.forEach((dot, index) => dot.addEventListener('click', () => goTo(index)));

  const startAutoplay = () => {
    clearInterval(intervalId);
    intervalId = setInterval(() => goTo(currentIndex + 1), CONFIG.carouselIntervalMs);
  };

  if (carousel) {
    carousel.addEventListener('mouseenter', () => clearInterval(intervalId));
    carousel.addEventListener('mouseleave', startAutoplay);
  }
  updateCarousel();
  startAutoplay();
}

function buildWhatsAppUrl() {
  const message = encodeURIComponent(CONFIG.whatsappMessage);
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${message}`;
}

function applyWhatsAppLinks() {
  const url = buildWhatsAppUrl();
  const links = [document.getElementById('whatsappCta'), document.getElementById('whatsappFloat')];
  links.forEach((link) => {
    if (link) link.href = url;
  });
}

const turnstileState = {
  widgetId: null,
  token: ''
};

function renderTurnstileWidget() {
  const container = document.getElementById('turnstileWidget');
  const siteKey = CONFIG.turnstileSiteKey.trim();
  if (!container) return;

  if (!siteKey) {
    container.classList.add('turnstile-widget-empty');
    container.innerHTML = '<p>Configura <strong>turnstileSiteKey</strong> en <strong>config.js</strong> para activar la verificación.</p>';
    return;
  }

  if (!window.turnstile || typeof window.turnstile.render !== 'function' || turnstileState.widgetId) {
    return;
  }

  container.classList.remove('turnstile-widget-empty');
  container.innerHTML = '';
  turnstileState.widgetId = window.turnstile.render('#turnstileWidget', {
    sitekey: siteKey,
    theme: CONFIG.turnstileTheme,
    size: CONFIG.turnstileSize,
    callback: (token) => {
      turnstileState.token = token;
    },
    'expired-callback': () => {
      turnstileState.token = '';
    },
    'timeout-callback': () => {
      turnstileState.token = '';
    },
    'error-callback': () => {
      turnstileState.token = '';
    }
  });
}

function getTurnstileToken() {
  if (!CONFIG.turnstileSiteKey.trim()) return '';
  if (turnstileState.token) return turnstileState.token;
  if (!window.turnstile || !turnstileState.widgetId || typeof window.turnstile.getResponse !== 'function') return '';
  return window.turnstile.getResponse(turnstileState.widgetId) || '';
}

function resetTurnstileWidget() {
  turnstileState.token = '';
  if (window.turnstile && turnstileState.widgetId && typeof window.turnstile.reset === 'function') {
    window.turnstile.reset(turnstileState.widgetId);
  }
}

window.renderTurnstileWidget = renderTurnstileWidget;

if (window.__turnstileReady) {
  renderTurnstileWidget();
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const submitButton = form ? form.querySelector('button[type="submit"]') : null;
  if (!form || !status) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    const turnstileToken = getTurnstileToken();

    if (!payload.nombre || !payload.correo || !payload.asunto || !payload.mensaje) {
      status.textContent = 'Completa los campos obligatorios para continuar.';
      return;
    }

    if (!CONFIG.turnstileSiteKey.trim()) {
      status.textContent = 'Agrega tu site key de Turnstile en config.js antes de enviar.';
      return;
    }

    if (!turnstileToken) {
      status.textContent = 'Completa la verificación de seguridad para continuar.';
      return;
    }

    payload['cf-turnstile-response'] = turnstileToken;
    status.textContent = 'Enviando mensaje...';
    if (submitButton) submitButton.disabled = true;

    if (!CONFIG.contactApiUrl) {
      await new Promise((resolve) => setTimeout(resolve, 600));
      status.textContent = 'Formulario listo. Solo falta colocar tu endpoint real en script.js para enviar a tu API.';
      form.reset();
      resetTurnstileWidget();
      if (submitButton) submitButton.disabled = false;
      return;
    }

    try {
      const response = await fetch(CONFIG.contactApiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error('No fue posible enviar el mensaje.');
      }

      status.textContent = 'Mensaje enviado correctamente.';
      form.reset();
      resetTurnstileWidget();
    } catch (error) {
      status.textContent = error.message || 'Ocurrió un error al enviar el mensaje.';
      resetTurnstileWidget();
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });
}

function initReveal() {
  const elements = document.querySelectorAll('.reveal');
  document.body.classList.add('animations-ready');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  elements.forEach((element) => observer.observe(element));
}

function initInteractiveHeadline() {
  const headline = document.querySelector('.hero-headline');
  if (!headline) return;

  const sourceText = headline.textContent.trim().replace(/\s+/g, ' ');
  if (!sourceText) return;

  const words = sourceText.split(' ');
  const fragment = document.createDocumentFragment();

  headline.setAttribute('aria-label', sourceText);

  words.forEach((word, wordIndex) => {
    const wordElement = document.createElement('span');
    wordElement.className = 'headline-word';
    wordElement.setAttribute('aria-hidden', 'true');

    Array.from(word).forEach((character) => {
      const characterElement = document.createElement('span');
      characterElement.className = 'headline-char';
      characterElement.textContent = character;
      wordElement.appendChild(characterElement);
    });

    fragment.appendChild(wordElement);

    if (wordIndex < words.length - 1) {
      fragment.appendChild(document.createTextNode(' '));
    }
  });

  headline.textContent = '';
  headline.appendChild(fragment);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotion.matches) return;

  const characters = Array.from(headline.querySelectorAll('.headline-char'));
  let animationFrame = null;
  let latestPointerEvent = null;

  const resetCharacter = (character) => {
    character.classList.remove('is-near');
    character.style.removeProperty('--char-depth');
    character.style.removeProperty('--char-lift');
    character.style.removeProperty('--char-scale');
  };

  const resetHeadline = () => {
    headline.classList.remove('is-interacting');
    headline.style.setProperty('--headline-tilt-x', '0deg');
    headline.style.setProperty('--headline-tilt-y', '0deg');
    headline.style.setProperty('--headline-shift-x', '0px');
    headline.style.setProperty('--headline-shift-y', '0px');
    characters.forEach(resetCharacter);

    if (animationFrame) {
      cancelAnimationFrame(animationFrame);
      animationFrame = null;
    }
  };

  const renderDepth = (event) => {
    const headlineRect = headline.getBoundingClientRect();
    const pointerX = Math.min(Math.max((event.clientX - headlineRect.left) / headlineRect.width, 0), 1);
    const pointerY = Math.min(Math.max((event.clientY - headlineRect.top) / headlineRect.height, 0), 1);

    headline.classList.add('is-interacting');
    headline.style.setProperty('--headline-glow-x', `${pointerX * 100}%`);
    headline.style.setProperty('--headline-glow-y', `${pointerY * 100}%`);
    headline.style.setProperty('--headline-tilt-x', `${(0.5 - pointerY) * 5}deg`);
    headline.style.setProperty('--headline-tilt-y', `${(pointerX - 0.5) * 7}deg`);
    headline.style.setProperty('--headline-shift-x', `${(pointerX - 0.5) * 6}px`);
    headline.style.setProperty('--headline-shift-y', `${(pointerY - 0.5) * 4}px`);

    const influenceRadius = Math.max(78, Math.min(150, headlineRect.width * 0.16));

    characters.forEach((character) => {
      const characterRect = character.getBoundingClientRect();
      const characterX = characterRect.left + characterRect.width / 2;
      const characterY = characterRect.top + characterRect.height / 2;
      const distance = Math.hypot(event.clientX - characterX, event.clientY - characterY);
      const strength = Math.max(0, 1 - distance / influenceRadius);

      if (strength <= 0.02) {
        resetCharacter(character);
        return;
      }

      character.classList.add('is-near');
      character.style.setProperty('--char-depth', `${-20 * strength}px`);
      character.style.setProperty('--char-lift', `${3.5 * strength}px`);
      character.style.setProperty('--char-scale', `${1 - 0.025 * strength}`);
    });
  };

  const handlePointerMove = (event) => {
    if (event.pointerType === 'touch') return;

    latestPointerEvent = event;

    if (!animationFrame) {
      animationFrame = requestAnimationFrame(() => {
        animationFrame = null;
        renderDepth(latestPointerEvent);
      });
    }
  };

  headline.addEventListener('pointermove', handlePointerMove);
  headline.addEventListener('pointerleave', resetHeadline);
}

function initSystemLightbox() {
  const grid = document.getElementById('systemsGrid');
  const lightbox = document.getElementById('imageLightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const closeBtn = document.getElementById('lightboxClose');
  if (!grid || !lightbox || !lightboxImage || !closeBtn) return;

  let triggerElement = null;

  const openLightbox = (trigger) => {
    triggerElement = trigger;
    lightboxImage.src = trigger.dataset.image;
    lightboxImage.alt = `Captura de pantalla ampliada de ${trigger.dataset.name}`;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    closeBtn.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    lightboxImage.src = '';
    if (triggerElement) triggerElement.focus();
  };

  grid.addEventListener('click', (event) => {
    const trigger = event.target.closest('.system-shot-btn');
    if (trigger) openLightbox(trigger);
  });

  closeBtn.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
  });
}

function initTopbarScrollShadow() {
  const topbar = document.querySelector('.topbar');
  if (!topbar) return;

  const updateTopbarState = () => {
    topbar.classList.toggle('is-scrolled', window.scrollY > 8);
  };

  updateTopbarState();
  window.addEventListener('scroll', updateTopbarState, { passive: true });
}

renderServices();
renderSystems();
renderUseCases();
renderClientLogos();
hydrateStaticIcons();
initInteractiveHeadline();
initCarousel();
applyWhatsAppLinks();
renderTurnstileWidget();
initContactForm();
initReveal();
initTopbarScrollShadow();
initSystemLightbox();
