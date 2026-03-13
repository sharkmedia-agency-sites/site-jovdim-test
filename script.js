document.addEventListener('DOMContentLoaded', () => {
  fetch('content.json')
    .then(res => res.json())
    .then(data => {
      const sections = data.sections.sort((a, b) => a.order - b.order);
      sections.forEach(section => renderSection(section));

      if (window.lucide) lucide.createIcons();

      initNavbar();
      initMobileMenu();
      initSmoothScroll();
      initScrollTop();
      initContactForm();

      setTimeout(() => {
        const loader = document.getElementById('page-loader');
        if (loader) {
          loader.style.opacity = '0';
          setTimeout(() => loader.remove(), 500);
        }
        setTimeout(initAnimations, 100);
      }, 300);
    });
});

/* ===== Animations ===== */
function initAnimations() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.scale-in, .fade-up, .hero-enter, .stagger-parent').forEach(el => {
      el.classList.add('visible');
    });
    return;
  }

  const heroEls = document.querySelectorAll('.hero-enter');
  heroEls.forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 200 + i * 180);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.scale-in, .fade-up, .stagger-parent').forEach(el => {
    observer.observe(el);
  });
}

/* ===== Render ===== */
function renderSection(section) {
  const { type, id, fields } = section;
  switch (type) {
    case 'navigation': renderNavigation(fields); break;
    case 'hero': renderHero(id, fields); break;
    case 'services_grid': renderServicesGrid(id, fields); break;
    case 'gallery': renderGallery(id, fields); break;
    case 'features': renderFeatures(id, fields); break;
    case 'cta_banner': renderCTA(id, fields); break;
    case 'contact': renderContact(id, fields); break;
    case 'footer': renderFooter(id, fields); break;
  }
}

function setField(container, field, value) {
  const el = container.querySelector(`[data-field="${field}"]`);
  if (el && value) el.textContent = value;
}

/* ===== Navigation ===== */
function renderNavigation(fields) {
  const logoImg = document.getElementById('nav-logo-img');
  if (logoImg && fields.logo_image) {
    logoImg.src = fields.logo_image;
    logoImg.alt = fields.logo_text || 'Logo';
  }

  const linksContainer = document.getElementById('nav-links');
  const mobileLinksContainer = document.getElementById('mobile-links');

  if (fields.links) {
    fields.links.forEach(link => {
      if (linksContainer) {
        const a = document.createElement('a');
        a.href = link.url;
        a.className = 'nav-link';
        a.textContent = link.label;
        linksContainer.appendChild(a);
      }
      if (mobileLinksContainer) {
        const a = document.createElement('a');
        a.href = link.url;
        a.className = 'mobile-link';
        a.textContent = link.label;
        mobileLinksContainer.appendChild(a);
      }
    });
  }

  const cta = document.getElementById('nav-cta');
  if (cta && fields.cta_text) {
    cta.innerHTML = `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>${fields.cta_text}`;
    cta.href = fields.cta_url;
  }

  const mobileCta = document.getElementById('mobile-cta');
  if (mobileCta && fields.cta_text) {
    mobileCta.textContent = fields.cta_text;
    mobileCta.href = fields.cta_url;
  }

  const floatingPhone = document.getElementById('floating-phone');
  if (floatingPhone && fields.cta_url) {
    floatingPhone.href = fields.cta_url;
  }
}

/* ===== Hero ===== */
function renderHero(id, fields) {
  const section = document.getElementById(id);
  if (!section) return;

  setField(section, 'label', fields.label);
  setField(section, 'headline', fields.headline);
  setField(section, 'subheadline', fields.subheadline);

  const bg = document.getElementById('hero-bg');
  if (bg && fields.background_image) {
    bg.style.backgroundImage = `url(${fields.background_image})`;
  }

  const ctaEl = section.querySelector('[data-field="cta_text"]');
  if (ctaEl && fields.cta_text) {
    ctaEl.innerHTML = `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>${fields.cta_text}`;
    ctaEl.href = fields.cta_url;
  }

}

/* ===== Services Grid ===== */
function renderServicesGrid(id, fields) {
  const section = document.getElementById(id);
  if (!section) return;

  setField(section, 'label', fields.label);
  setField(section, 'headline', fields.headline);
  setField(section, 'subheadline', fields.subheadline);

  const grid = document.getElementById('services-grid');
  if (!grid || !fields.items) return;

  fields.items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'service-card stagger-item';
    card.innerHTML = `
      <div class="service-icon"><i data-lucide="${item.icon}" class="w-5 h-5"></i></div>
      <h3 class="font-heading font-bold text-lg text-dark mb-2">${item.title}</h3>
      <p class="text-muted text-sm leading-relaxed">${item.description}</p>
    `;
    grid.appendChild(card);
  });
}

/* ===== Gallery ===== */
function renderGallery(id, fields) {
  const section = document.getElementById(id);
  if (!section) return;

  setField(section, 'label', fields.label);
  setField(section, 'headline', fields.headline);
  setField(section, 'subheadline', fields.subheadline);

  const grid = document.getElementById('gallery-grid');
  if (!grid || !fields.items) return;

  fields.items.forEach((item, i) => {
    const div = document.createElement('div');
    div.className = 'gallery-item stagger-item';
    div.innerHTML = `
      <img src="${item.image}" alt="${item.alt}" class="gallery-img" onerror="this.parentElement.classList.add('gallery-placeholder')">
      <div class="gallery-placeholder-content"><i data-lucide="image-plus" class="w-8 h-8"></i><span>Foto ${i + 1}</span></div>
    `;
    grid.appendChild(div);
  });
}

/* ===== Features ===== */
function renderFeatures(id, fields) {
  const section = document.getElementById(id);
  if (!section) return;

  setField(section, 'label', fields.label);
  setField(section, 'headline', fields.headline);

  const grid = document.getElementById('features-grid');
  if (!grid || !fields.items) return;

  fields.items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'feature-card stagger-item';
    card.innerHTML = `
      <div class="feature-icon"><i data-lucide="${item.icon}" class="w-5 h-5"></i></div>
      <h3 class="font-heading font-semibold text-dark text-lg mb-2">${item.title}</h3>
      <p class="text-muted text-sm leading-relaxed">${item.description}</p>
    `;
    grid.appendChild(card);
  });
}

/* ===== CTA Banner ===== */
function renderCTA(id, fields) {
  const section = document.getElementById(id);
  if (!section) return;

  setField(section, 'headline', fields.headline);
  setField(section, 'text', fields.text);

  const bg = document.getElementById('cta-bg');
  if (bg && fields.background_image) {
    bg.style.backgroundImage = `url(${fields.background_image})`;
  }

  const cta = section.querySelector('[data-field="cta_text"]');
  if (cta && fields.cta_text) {
    cta.innerHTML = `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>${fields.cta_text}`;
    cta.href = fields.cta_url;
  }
}

/* ===== Contact ===== */
function renderContact(id, fields) {
  const section = document.getElementById(id);
  if (!section) return;

  setField(section, 'label', fields.label);
  setField(section, 'headline', fields.headline);
  setField(section, 'text', fields.text);
  setField(section, 'form_heading', fields.form_heading);
  setField(section, 'form_success_title', fields.form_success_title);
  setField(section, 'form_success_text', fields.form_success_text);

  const infoContainer = document.getElementById('contact-info');
  if (infoContainer) {
    const items = [];
    if (fields.phone) {
      items.push({ icon: 'phone', label: 'Telefón', value: fields.phone, href: `tel:${fields.phone.replace(/\s/g, '')}` });
    }
    if (fields.email) {
      items.push({ icon: 'mail', label: 'E-mail', value: fields.email, href: `mailto:${fields.email}` });
    }
    if (fields.address) {
      items.push({ icon: 'map-pin', label: 'Lokalita', value: fields.address });
    }

    items.forEach(item => {
      const div = document.createElement('div');
      div.className = 'flex gap-4 items-start';
      div.innerHTML = `
        <div class="contact-info-icon"><i data-lucide="${item.icon}" class="w-5 h-5"></i></div>
        <div>
          <div class="text-sm text-gray-500 mb-1">${item.label}</div>
          ${item.href
            ? `<a href="${item.href}" class="text-white font-medium hover:text-accent transition-colors">${item.value}</a>`
            : `<span class="text-white font-medium">${item.value}</span>`
          }
        </div>
      `;
      infoContainer.appendChild(div);
    });
  }

  // Form fields
  const formContainer = document.getElementById('form-fields');
  if (formContainer && fields.form_fields) {
    fields.form_fields.forEach(field => {
      const wrapper = document.createElement('div');
      wrapper.innerHTML = `<label class="block text-sm font-medium text-dark mb-2">${field.label}</label>`;

      if (field.type === 'textarea') {
        wrapper.innerHTML += `<textarea class="form-input" rows="5" placeholder="${field.placeholder}" ${field.required ? 'required' : ''}></textarea>`;
      } else {
        wrapper.innerHTML += `<input type="${field.type}" class="form-input" placeholder="${field.placeholder}" ${field.required ? 'required' : ''}>`;
      }

      formContainer.appendChild(wrapper);
    });
  }

  const submitBtn = document.getElementById('form-submit');
  if (submitBtn && fields.form_submit_text) {
    submitBtn.textContent = fields.form_submit_text;
  }
}

/* ===== Footer ===== */
function renderFooter(id, fields) {
  const nameEl = document.getElementById('footer-name');
  if (nameEl) nameEl.textContent = fields.company_name;

  const descEl = document.getElementById('footer-desc');
  if (descEl) descEl.textContent = fields.description;

  const copyrightEl = document.getElementById('footer-copyright');
  if (copyrightEl) copyrightEl.textContent = fields.copyright;

  const contactEl = document.getElementById('footer-contact');
  if (contactEl) {
    let html = '';
    if (fields.phone) {
      html += `<a href="tel:${fields.phone.replace(/\s/g, '')}" class="text-muted hover:text-primary transition-colors text-sm">${fields.phone}</a>`;
    }
    contactEl.innerHTML = html;
  }
}

/* ===== Utilities ===== */
function initNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });
}

function initMobileMenu() {
  const toggle = document.getElementById('mobile-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    menu.classList.toggle('hidden');
  });

  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      menu.classList.add('hidden');
    }
  });
}

function initSmoothScroll() {
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function initScrollTop() {
  const btn = document.getElementById('scroll-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.classList.add('hidden');
    const success = document.getElementById('form-success');
    if (success) success.classList.remove('hidden');
  });
}
