(() => {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  let language = localStorage.getItem('habiba-language') === 'ar' ? 'ar' : 'en';
  let activeProjectId = null;
  const t = key => window.TRANSLATIONS[language][key] ?? key;
  const toggle = $('#language-toggle');

  const projectRevealObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); projectRevealObserver.unobserve(entry.target); } }), { threshold: 0.12, rootMargin: '0px 0px -30px 0px' })
    : null;
  const testimonialRevealObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); testimonialRevealObserver.unobserve(entry.target); } }), { threshold: 0.12, rootMargin: '0px 0px -24px 0px' })
    : null;

  function applyTranslations() {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.body.dir = language === 'ar' ? 'rtl' : 'ltr';
    toggle.textContent = language === 'ar' ? 'English' : 'عربي';
    toggle.setAttribute('aria-label', language === 'ar' ? 'Switch language to English' : 'غيّر اللغة إلى العربية');
    $$('[data-i18n]').forEach(el => { const value = t(el.dataset.i18n); el.innerHTML = value; });
    $$('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    const copyStatus = $('#copy-email-status');
    if (copyStatus?.dataset.copyState) copyStatus.textContent = t(copyStatus.dataset.copyState === 'success' ? 'contact.copied' : 'contact.copyFailed');
    $('.dialog-close').setAttribute('aria-label', t('projects.close'));
    $('#lightbox-close').setAttribute('aria-label', t('projects.closeImage'));
    $('#lightbox-previous').setAttribute('aria-label', t('projects.previousScreenshot'));
    $('#lightbox-next').setAttribute('aria-label', t('projects.nextScreenshot'));
    renderProjects($('.filter-button.selected')?.dataset.filter || 'all');
    if (activeProjectId && $('#project-dialog').open) openProject(activeProjectId);
    if (lightboxProject && $('#screenshot-dialog').open) updateLightbox();
    renderAboutWork();
    renderTestimonials();
    renderTrainingCourses();
    updatePersonalData();
  }
  toggle.addEventListener('click', () => {
    language = language === 'en' ? 'ar' : 'en';
    localStorage.setItem('habiba-language', language);
    applyTranslations();
  });

  const personal = window.PERSONAL_DATA;
  function renderAboutWork() {
    const container = $('#about-work-items');
    if (!container) return;
    container.replaceChildren();
    container.setAttribute('aria-label', t('about.projectLabel'));
    ['qabas', 'streetbite', 'connectme'].forEach(id => {
      const project = window.PROJECTS.find(item => item.id === id);
      if (!project) return;
      const item = document.createElement('div');
      item.className = 'about-work-item';
      const name = document.createElement('strong');
      const type = document.createElement('span');
      name.textContent = project.name[language];
      type.textContent = project.type[language];
      item.append(name, type);
      container.append(item);
    });
  }

  function renderTrainingCourses() {
    const container = $('#training-grid');
    if (!container) return;
    container.replaceChildren();
    (window.TRAINING_COURSES || []).forEach(course => {
      const card = document.createElement('article');
      card.className = 'training-card reveal is-visible';
      const title = document.createElement('h3');
      title.textContent = t(course.courseKey);
      const provider = document.createElement('p');
      provider.className = 'training-provider';
      const providerLabel = document.createElement('span');
      providerLabel.textContent = `${t('training.providerLabel')}: `;
      const providerName = document.createElement('strong');
      providerName.textContent = t(course.providerKey);
      provider.append(providerLabel, providerName);
      card.append(title, provider);

      if (course.date) {
        const date = document.createElement('p');
        date.className = 'training-date';
        date.textContent = `${t('training.dateLabel')}: ${course.date}`;
        card.append(date);
      }
      if (course.certificateUrl) {
        const link = document.createElement('a');
        link.className = 'training-certificate';
        link.href = course.certificateUrl;
        link.target = '_blank';
        link.rel = 'noreferrer';
        link.textContent = t('training.certificateLink');
        card.append(link);
      }
      container.append(card);
    });
  }

  function renderTestimonials() {
    const container = $('#testimonials-grid');
    if (!container) return;
    $$('.testimonial-card', container).forEach(card => testimonialRevealObserver?.unobserve(card));
    container.replaceChildren();
    const getText = value => typeof value === 'string' ? value : (value?.[language] || value?.en || '');
    const testimonials = (window.TESTIMONIALS || []).filter(item =>
      !item.isPlaceholder && getText(item.quote).trim() && getText(item.reviewerName).trim()
      && getText(item.reviewerRole).trim() && getText(item.organization).trim()
    );

    if (!testimonials.length) {
      const placeholder = document.createElement('article');
      placeholder.className = 'testimonial-card testimonial-placeholder reveal';
      placeholder.setAttribute('role', 'note');
      const mark = document.createElement('span');
      mark.className = 'testimonial-quote-mark';
      mark.setAttribute('aria-hidden', 'true');
      mark.textContent = '“';
      const label = document.createElement('p');
      label.className = 'testimonial-placeholder-label';
      label.textContent = t('testimonials.placeholderLabel');
      const message = document.createElement('p');
      message.className = 'testimonial-placeholder-message';
      message.textContent = t('testimonials.placeholder');
      placeholder.append(mark, label, message);
      container.append(placeholder);
      if (!testimonialRevealObserver || placeholder.getBoundingClientRect().top < innerHeight * .9) placeholder.classList.add('is-visible');
      else testimonialRevealObserver.observe(placeholder);
      return;
    }

    testimonials.forEach(item => {
      const card = document.createElement('article');
      card.className = 'testimonial-card reveal';
      const mark = document.createElement('span');
      mark.className = 'testimonial-quote-mark';
      mark.setAttribute('aria-hidden', 'true');
      mark.textContent = '“';
      const quote = document.createElement('blockquote');
      quote.textContent = getText(item.quote);
      const reviewer = document.createElement('div');
      reviewer.className = 'testimonial-reviewer';
      if (item.profileImage) {
        const image = document.createElement('img');
        image.className = 'testimonial-avatar';
        image.src = item.profileImage;
        image.alt = getText(item.reviewerName);
        image.loading = 'lazy';
        image.decoding = 'async';
        reviewer.append(image);
      }
      const identity = document.createElement('div');
      identity.className = 'testimonial-identity';
      const name = document.createElement('strong');
      name.textContent = getText(item.reviewerName);
      const role = document.createElement('span');
      role.textContent = getText(item.reviewerRole);
      const organization = document.createElement('span');
      organization.className = 'testimonial-organization';
      organization.textContent = getText(item.organization);
      identity.append(name, role, organization);
      reviewer.append(identity);
      if (item.linkedInUrl) {
        try {
          const url = new URL(item.linkedInUrl);
          if (url.protocol === 'https:' && /(^|\.)linkedin\.com$/i.test(url.hostname)) {
            const link = document.createElement('a');
            link.className = 'testimonial-linkedin';
            link.href = url.href;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.textContent = 'in';
            link.setAttribute('aria-label', `${getText(item.reviewerName)} — LinkedIn`);
            reviewer.append(link);
          }
        } catch { /* Ignore invalid optional profile links. */ }
      }
      card.append(mark, quote, reviewer);
      container.append(card);
      if (!testimonialRevealObserver || card.getBoundingClientRect().top < innerHeight * .9) card.classList.add('is-visible');
      else testimonialRevealObserver.observe(card);
    });
  }

  function isTodo(value) { return !value || value.startsWith('TODO'); }
  function updatePersonalData() {
    $$('[data-social="github"]').forEach(a => { a.href = isTodo(personal.github) ? '#contact' : personal.github; a.setAttribute('aria-label', 'GitHub profile'); a.target = '_blank'; a.rel = 'noopener noreferrer'; });
    $$('[data-social="linkedin"]').forEach(a => { a.href = isTodo(personal.linkedin) ? '#contact' : personal.linkedin; a.setAttribute('aria-label', 'LinkedIn profile'); a.target = '_blank'; a.rel = 'noopener noreferrer'; });
    const emailLink = $('[data-contact="email"]');
    if (!isTodo(personal.email)) { emailLink.href = `mailto:${personal.email}`; $('[data-contact-label="email"]').textContent = personal.email; }
    const linkedin = $('[data-contact="linkedin"]');
    if (!isTodo(personal.linkedin)) { linkedin.href = personal.linkedin; linkedin.target = '_blank'; linkedin.rel = 'noopener noreferrer'; $('[data-contact-label="linkedin"]').textContent = personal.linkedin; }
    const github = $('[data-contact="github"]');
    if (!isTodo(personal.github)) { github.href = personal.github; github.target = '_blank'; github.rel = 'noopener noreferrer'; $('[data-contact-label="github"]').textContent = personal.github; }
    const whatsapp = $('[data-contact="whatsapp"]');
    if (!isTodo(personal.whatsapp)) { const url = personal.whatsapp.startsWith('http') ? personal.whatsapp : `https://wa.me/${personal.whatsapp.replace(/\D/g, '')}`; whatsapp.href = url; $('[data-contact-label="whatsapp"]').textContent = personal.whatsapp; }
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
  }
  function screenshotAlt(project, screenshot) {
    return typeof screenshot.alt === 'string' ? screenshot.alt : (screenshot.alt?.[language] || project.name[language]);
  }
  function projectGalleryMarkup(project) {
    const screenshots = project.screenshots || [];
    if (!screenshots.length) {
      return `<div class="project-gallery project-gallery-empty" aria-label="${t('projects.noScreenshots')}"><div class="project-phone" aria-hidden="true"><span class="project-phone-speaker"></span><div class="project-phone-screen project-phone-empty-screen"><span>${t('projects.noScreenshots')}</span></div></div></div>`;
    }
    const first = screenshots[0];
    const controls = screenshots.length > 1 ? `<div class="project-gallery-controls"><button type="button" data-gallery-action="previous" aria-label="${t('projects.previousScreenshot')}">&larr;</button><span data-gallery-counter>${t('projects.screenshotCounter').replace('{current}', '1').replace('{total}', screenshots.length)}</span><button type="button" data-gallery-action="next" aria-label="${t('projects.nextScreenshot')}">&rarr;</button></div><div class="project-gallery-dots">${screenshots.map((_, index) => `<button type="button" data-gallery-index="${index}" aria-label="${t('projects.screenshotLabel')} ${index + 1}" aria-current="${index === 0}"></button>`).join('')}</div>` : '';
    return `<div class="project-gallery"><div class="project-phone"><span class="project-phone-speaker" aria-hidden="true"></span><button class="project-phone-screen screenshot-open" type="button" data-open-screenshot aria-label="${t('projects.openScreenshot')}: ${escapeHtml(screenshotAlt(project, first))}"><img class="project-screenshot-image" src="${escapeHtml(first.src)}" alt="${escapeHtml(screenshotAlt(project, first))}" loading="lazy" decoding="async"></button></div>${controls}</div>`;
  }
  function renderProjects(filter = 'all') {
    const grid = $('#projects-grid');
    $$('.project-card', grid).forEach(card => projectRevealObserver?.unobserve(card));
    grid.replaceChildren();
    window.PROJECTS.filter(project => filter === 'all' || project.filters.includes(filter)).forEach((project, index) => {
      const card = document.createElement('article');
      card.className = 'project-card project-card-reveal';
      card.style.setProperty('--project-accent', project.accent);
      card.style.setProperty('--card-index', index);
      const repoAction = project.githubUrl
        ? `<a class="card-link" href="${project.githubUrl}" target="_blank" rel="noopener noreferrer">${t('projects.github')} <span aria-hidden="true">&rarr;</span></a>`
        : `<span class="card-link repository-coming-soon">${t('projects.repositoryComingSoon')}</span>`;
      card.innerHTML = `${projectGalleryMarkup(project)}<div class="project-card-body"><div class="project-card-head"><span class="project-symbol" aria-hidden="true">${project.icon}</span><span class="project-type">${project.type[language]}</span></div><h3>${project.name[language]}</h3><span class="project-status">&bull; ${project.status[language]}</span><p class="project-summary">${project.description[language]}</p><div class="project-tags">${project.tags.map(tag => `<span>${tag}</span>`).join('')}</div><div class="project-card-foot"><button type="button" data-project="${project.id}">${t('projects.view')} <span aria-hidden="true">&rarr;</span></button>${repoAction}</div></div>`;
      grid.append(card);
      if (projectRevealObserver) projectRevealObserver.observe(card);
      else card.classList.add('is-visible');
      setupCardGallery(card, project);
    });
    $$('.project-card [data-project]').forEach(button => button.addEventListener('click', () => openProject(button.dataset.project)));
  }
  function setupCardGallery(card, project) {
    const gallery = $('.project-gallery', card);
    const screenshots = project.screenshots || [];
    if (!gallery || !screenshots.length) return;
    let activeIndex = 0;
    const update = index => {
      activeIndex = (index + screenshots.length) % screenshots.length;
      const screenshot = screenshots[activeIndex];
      const image = $('.project-screenshot-image', gallery);
      image.classList.add('is-changing');
      image.src = screenshot.src;
      image.alt = screenshotAlt(project, screenshot);
      $('[data-open-screenshot]', gallery).setAttribute('aria-label', `${t('projects.openScreenshot')}: ${image.alt}`);
      $('[data-gallery-counter]', gallery).textContent = t('projects.screenshotCounter').replace('{current}', activeIndex + 1).replace('{total}', screenshots.length);
      $$('[data-gallery-index]', gallery).forEach((dot, dotIndex) => dot.setAttribute('aria-current', String(dotIndex === activeIndex)));
      requestAnimationFrame(() => image.classList.remove('is-changing'));
    };
    $('[data-gallery-action="previous"]', gallery)?.addEventListener('click', () => update(activeIndex - 1));
    $('[data-gallery-action="next"]', gallery)?.addEventListener('click', () => update(activeIndex + 1));
    $$('[data-gallery-index]', gallery).forEach(dot => dot.addEventListener('click', () => update(Number(dot.dataset.galleryIndex))));
    $('[data-open-screenshot]', gallery)?.addEventListener('click', () => openScreenshot(project.id, activeIndex));
  }
  function openProject(id) {
    activeProjectId = id;
    const project = window.PROJECTS.find(item => item.id === id);
    const content = $('#dialog-content');
    const features = project.features?.[language] || [];
    const plannedTags = project.plannedTags?.[language] || [];
    const notes = project.notes?.[language];
    const featureSection = features.length
      ? `<h3 class="dialog-section-title">${project.featureHeading?.[language] || t('projects.features')}</h3><ul class="dialog-feature-list">${features.map(feature => `<li>${feature}</li>`).join('')}</ul>`
      : '';
    const legacyDetails = !features.length && project.details?.[language] ? `<p class="dialog-description">${project.details[language]}</p>` : '';
    const goal = project.expectedResult?.[language] ? `<div class="dialog-goal"><h3 class="dialog-section-title">${t('projects.projectGoal')}</h3><p>${project.expectedResult[language]}</p></div>` : '';
    const technologyTags = [...project.tags.map(tag => `<span>${tag}</span>`), ...plannedTags.map(tag => `<span class="planned-tag">${tag}</span>`)].join('');
    content.innerHTML = `<span class="dialog-project-icon" style="--dialog-accent:${project.accent}">${project.icon}</span><p class="dialog-type">${project.type[language]}</p><h2 class="dialog-title" id="dialog-title">${project.name[language]}</h2><p class="dialog-status">&bull; ${project.status[language]}</p><p class="dialog-description">${project.description[language]}</p>${legacyDetails}${featureSection}${notes ? `<p class="dialog-project-note">${notes}</p>` : ''}${goal}<h3 class="dialog-section-title dialog-tech-title">${t('projects.technologies')}</h3><div class="dialog-tech">${technologyTags}</div>`;
    const dialog = $('#project-dialog');
    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
    }
  }
  let lightboxProject = null;
  let lightboxIndex = 0;
  function updateLightbox() {
    if (!lightboxProject) return;
    const screenshots = lightboxProject.screenshots || [];
    const screenshot = screenshots[lightboxIndex];
    const image = $('#lightbox-image');
    image.src = screenshot.src;
    image.alt = screenshotAlt(lightboxProject, screenshot);
    $('#lightbox-caption').textContent = screenshot.caption?.[language] || screenshot.caption || screenshotAlt(lightboxProject, screenshot);
    $('#lightbox-counter').textContent = t('projects.screenshotCounter').replace('{current}', lightboxIndex + 1).replace('{total}', screenshots.length);
    $('#lightbox-previous').hidden = screenshots.length < 2;
    $('#lightbox-next').hidden = screenshots.length < 2;
  }
  function openScreenshot(projectId, index) {
    const project = window.PROJECTS.find(item => item.id === projectId);
    if (!project?.screenshots?.length) return;
    lightboxProject = project;
    lightboxIndex = index;
    updateLightbox();
    const dialog = $('#screenshot-dialog');
    if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
  }
  function moveLightbox(direction) {
    const count = lightboxProject?.screenshots?.length || 0;
    if (count < 2) return;
    lightboxIndex = (lightboxIndex + direction + count) % count;
    updateLightbox();
  }
  $$('.filter-button').forEach(button => button.addEventListener('click', () => {
    $$('.filter-button').forEach(item => item.classList.toggle('selected', item === button)); renderProjects(button.dataset.filter);
  }));
  $('.dialog-close').addEventListener('click', () => $('#project-dialog').close());
  $('#project-dialog').addEventListener('click', event => { if (event.target === event.currentTarget) event.currentTarget.close(); });
  const screenshotDialog = $('#screenshot-dialog');
  $('#lightbox-close').addEventListener('click', () => screenshotDialog.close());
  $('#lightbox-previous').addEventListener('click', () => moveLightbox(-1));
  $('#lightbox-next').addEventListener('click', () => moveLightbox(1));
  screenshotDialog.addEventListener('click', event => { if (event.target === screenshotDialog) screenshotDialog.close(); });
  screenshotDialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') { event.preventDefault(); moveLightbox(1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); moveLightbox(-1); }
  });
  let swipeStartX = null;
  $('.lightbox-stage').addEventListener('pointerdown', event => { swipeStartX = event.clientX; });
  $('.lightbox-stage').addEventListener('pointerup', event => {
    if (swipeStartX === null) return;
    const distance = event.clientX - swipeStartX;
    if (Math.abs(distance) > 45) moveLightbox(distance < 0 ? 1 : -1);
    swipeStartX = null;
  });

  const menu = $('.menu-toggle');
  const nav = $('#nav-links');
  menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); nav.classList.toggle('open', open); });
  $$('.nav-link').forEach(link => link.addEventListener('click', () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }));

  const sections = $$('main section[id]');
  const navLinks = $$('.nav-link');
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      $$('.reveal', entry.target).forEach(el => el.classList.add('is-visible'));
      navLinks.forEach(link => link.classList.toggle('active', link.hash === `#${entry.target.id}`));
    }
  }), { threshold: .16 });
  sections.forEach(section => observer.observe(section));
  $$('.reveal').forEach(el => { if (el.getBoundingClientRect().top < innerHeight * .9) el.classList.add('is-visible'); });

  const topButton = $('#back-to-top');
  addEventListener('scroll', () => topButton.classList.toggle('visible', scrollY > 450), { passive: true });
  topButton.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
  $('#year').textContent = new Date().getFullYear();

  const form = $('#contact-form');
  const copyEmailButton = $('#copy-email');
  const copyEmailStatus = $('#copy-email-status');
  let copyFeedbackTimer;
  async function copyContactEmail() {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(personal.email);
        copied = true;
      }
    } catch { /* Use the fallback for browsers without clipboard permission. */ }
    if (!copied) {
      const temporaryInput = document.createElement('textarea');
      temporaryInput.value = personal.email;
      temporaryInput.setAttribute('readonly', '');
      temporaryInput.style.position = 'fixed';
      temporaryInput.style.opacity = '0';
      document.body.append(temporaryInput);
      temporaryInput.select();
      try { copied = document.execCommand('copy'); } catch { copied = false; }
      temporaryInput.remove();
    }
    copyEmailStatus.dataset.copyState = copied ? 'success' : 'failure';
    copyEmailStatus.textContent = t(copied ? 'contact.copied' : 'contact.copyFailed');
    clearTimeout(copyFeedbackTimer);
    copyFeedbackTimer = setTimeout(() => {
      copyEmailStatus.dataset.copyState = '';
      copyEmailStatus.textContent = '';
    }, 3200);
  }
  copyEmailButton.addEventListener('click', copyContactEmail);
  const fields = ['name', 'email', 'subject', 'message'];
  function validate(field) {
    const input = $(`#${field}`), error = $(`[data-error="${field}"]`);
    let message = '';
    if (!input.value.trim()) message = t('contact.errorRequired');
    else if (field === 'name' && input.value.trim().length < 2) message = t('contact.errorName');
    else if (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) message = t('contact.errorEmail');
    else if (field === 'subject' && input.value.trim().length < 3) message = t('contact.errorSubject');
    else if (field === 'message' && input.value.trim().length < 10) message = t('contact.errorMessage');
    input.setAttribute('aria-invalid', String(Boolean(message))); error.textContent = message; return !message;
  }
  fields.forEach(field => $(`#${field}`).addEventListener('blur', () => validate(field)));
  form.addEventListener('submit', event => {
    event.preventDefault();
    const valid = fields.map(validate).every(Boolean);
    $('#form-status').textContent = valid ? t('contact.validated') : '';
    if (!valid) $(`[aria-invalid="true"]`, form).focus();
  });
  applyTranslations();
})();
