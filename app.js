/**
 * Portfolio Application Logic
 * Handles dynamic content rendering and interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    initializePortfolio();
    initializeNavigation();
    initializeScrollAnimations();
    initializeParallax();
    initializeImageLoading();
    initializeContactActions();
    initializePreviewModal();
});

/**
 * Initialize portfolio with data
 */
function initializePortfolio() {
    document.getElementById('current-year').textContent = new Date().getFullYear();
    populateHeroSection();
    populateServicesSection();
    populateFeaturedWork();
    populateAboutSection();
    populateSkills();
    populatePublications();
    populateCollaborations();
}

/**
 * Populate hero section
 */
function populateHeroSection() {
    const { personal } = portfolioData;

    document.getElementById('hero-name').textContent = personal.name;
    document.getElementById('hero-subtitle').textContent = personal.title;
    document.getElementById('hero-description').textContent = personal.description;

    const cvButton = document.getElementById('download-cv');
    if (cvButton && personal.cvFile) {
        cvButton.href = personal.cvFile;
    }
}

/**
 * Populate services/expertise section
 */
function populateServicesSection() {
    const { services } = portfolioData;
    const container = document.getElementById('services-grid');
    if (!container || !services) return;

    const serviceIcons = {
        ai: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z"/><path d="M8 14v.5"/><path d="M16 14v.5"/><path d="M9.5 17.5h5"/></svg>`,
        data: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
        code: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
        research: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`
    };

    services.forEach((service, index) => {
        const card = document.createElement('div');
        card.className = 'service-card';
        card.style.animationDelay = `${index * 0.1}s`;
        const highlightsHtml = Array.isArray(service.highlights) && service.highlights.length
            ? `<div class="service-highlights">${service.highlights.map(item => `<span class="feature">${item}</span>`).join('')}</div>`
            : '';
        card.innerHTML = `
            <div class="service-icon">${serviceIcons[service.icon] || ''}</div>
            <h3 class="service-title">${service.title}</h3>
            <p class="service-description">${service.description}</p>
            ${highlightsHtml}
        `;
        container.appendChild(card);
    });
}

/**
 * Populate featured work (apps + projects combined)
 */
function populateFeaturedWork() {
    const { featuredWork } = portfolioData;
    const container = document.getElementById('apps-grid');
    if (!container || !featuredWork) return;

    const platformIcons = {
        'Android': `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M17.523 15.341c-.5 0-.904-.404-.904-.904s.404-.904.904-.904.904.404.904.904-.404.904-.904.904m-11.046 0c-.5 0-.904-.404-.904-.904s.404-.904.904-.904.904.404.904.904-.404.904-.904.904m11.4-6.057l1.96-3.394c.108-.188.044-.428-.144-.536-.188-.108-.428-.043-.536.144l-1.986 3.439C15.584 8.27 13.863 7.87 12 7.87c-1.863 0-3.584.4-5.17 1.067L4.844 5.498c-.108-.187-.348-.252-.536-.144-.188.108-.252.348-.144.536l1.96 3.394C2.69 11.081.344 14.543.344 18.5h23.312c0-3.957-2.346-7.419-5.779-9.216z"/></svg>`,
        'Android TV': `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="15" rx="2" ry="2"/><polyline points="17 2 12 7 7 2"/></svg>`,
        'Windows': `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801"/></svg>`,
        'Web App': `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
        'CLI Tool': `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
        'Agent Harness': `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`,
        'Desktop & API': `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
        'Desktop App': `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`
    };

    // Larger glyphs for the card icon tile (projects without a logo image)
    const glyphIcons = {
        chart: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,
        health: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
        wallet: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/></svg>`,
        agent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`,
        sparkles: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>`,
        language: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
        gallery: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
        pulse: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
        education: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`
    };

    const githubIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`;
    const externalIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`;
    const previewIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;

    featuredWork.forEach((item, index) => {
        const card = document.createElement('article');
        card.className = 'app-card';
        card.dataset.category = item.category || 'all';
        card.dataset.featured = item.featured ? 'true' : 'false';
        if (!item.featured) {
            card.classList.add('is-hidden');
        }
        card.style.animationDelay = `${index * 0.08}s`;

        // Primary action: apps download/install, projects open the live demo
        // (or the repo when there is no demo).
        let primaryAction = '';
        if (item.type === 'app' && item.downloadFile) {
            const isPlayStore = /play\.google\.com/i.test(item.downloadFile);
            const isPlayBeta = /play\.google\.com\/apps\/internaltest/i.test(item.downloadFile);
            const isExternal = /^https?:\/\//i.test(item.downloadFile);
            const downloadAttrs = isExternal
                ? `href="${item.downloadFile}" target="_blank" rel="noopener noreferrer"`
                : `href="${item.downloadFile}" download`;
            const titleAttr = isPlayBeta ? ' title="Google Play Closed Beta"' : '';
            const downloadIcon = isPlayStore
                ? `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.39 12l2.308-2.491zM5.864 2.658L16.802 8.99l-2.303 2.303-8.635-8.635z"/></svg>`
                : `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`;
            const downloadLabel = isPlayBeta ? 'Google Play (Beta)' : (isPlayStore ? 'Get on Google Play' : 'Download');
            primaryAction = `
                <a ${downloadAttrs}${titleAttr} class="btn btn-download">
                    ${downloadIcon}
                    <span>${downloadLabel}</span>
                </a>
            `;
        } else if (item.liveUrl) {
            primaryAction = `
                <a href="${item.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-download">
                    ${externalIcon}
                    <span>Live Demo</span>
                </a>
            `;
        } else if (item.githubUrl) {
            primaryAction = `
                <a href="${item.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-download">
                    ${githubIcon}
                    <span>View Source</span>
                </a>
            `;
        }
        const githubIsPrimary = item.type !== 'app' && !item.liveUrl && item.githubUrl;
        const hasPreview = Boolean(item.previewImage);
        const actionCount = (primaryAction ? 1 : 0) + (hasPreview ? 1 : 0) + (item.releaseUrl ? 1 : 0) + (item.githubUrl && !githubIsPrimary ? 1 : 0);

        card.innerHTML = `
            <div class="app-body">
                <div class="app-header">
                    <div class="app-icon">
                        ${item.icon ? `<img src="${item.icon}" alt="${item.title}" style="${item.iconZoom ? `transform: scale(${item.iconZoom}); transform-origin: ${item.iconFocus || '50% 50%'};` : ''}" onerror="this.style.display='none'" />` : ''}
                        <div class="app-icon-fallback">${glyphIcons[item.glyph] || platformIcons[item.platform] || ''}</div>
                    </div>
                    <div class="app-platform">
                        ${platformIcons[item.platform] || ''}
                        <span>${item.platform}</span>
                    </div>
                </div>
                <div class="app-content">
                    <h3 class="app-title">${item.title}</h3>
                    <p class="app-description">${item.description}</p>
                    <div class="app-features">
                        ${item.tags.map(tag => `<span class="feature">${tag}</span>`).join('')}
                    </div>
                </div>
                <div class="app-actions${actionCount >= 3 ? ' app-actions-triple' : ''}">
                    ${primaryAction}
                    ${hasPreview ? `
                        <button type="button" class="btn btn-github btn-preview" data-preview-id="${item.id}" title="Preview App Interface">
                            ${previewIcon}
                            <span>Preview</span>
                        </button>
                    ` : ''}
                    ${item.releaseUrl ? `
                        <a href="${item.releaseUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-release" title="View Release">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l2.4 7.4H22l-6 4.6 2.3 7.4-6.3-4.6L5.7 21.4 8 14 2 9.4h7.6z"/></svg>
                            <span>Release</span>
                        </a>
                    ` : ''}
                    ${item.githubUrl && !githubIsPrimary ? `
                        <a href="${item.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-github">
                            ${githubIcon}
                            <span>Source</span>
                        </a>
                    ` : ''}
                </div>
            </div>
        `;
        container.appendChild(card);
    });

    const filtersContainer = document.getElementById('apps-filters');
    if (filtersContainer) {
        const categories = [
            { id: 'featured', label: 'Featured' },
            { id: 'ai', label: 'AI, NLP & Agents' },
            { id: 'apps', label: 'Apps & Systems' },
            { id: 'web', label: 'Data, Finance & Web' },
            { id: 'all', label: `All Work (${featuredWork.length})` }
        ];

        categories.forEach((cat, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `filter-btn${idx === 0 ? ' active' : ''}`;
            btn.dataset.filter = cat.id;
            btn.setAttribute('role', 'tab');
            btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
            btn.textContent = cat.label;

            btn.addEventListener('click', () => {
                filtersContainer.querySelectorAll('.filter-btn').forEach(b => {
                    const isActive = b === btn;
                    b.classList.toggle('active', isActive);
                    b.setAttribute('aria-selected', isActive ? 'true' : 'false');
                });

                container.querySelectorAll('.app-card').forEach(card => {
                    const show = cat.id === 'all'
                        || (cat.id === 'featured' && card.dataset.featured === 'true')
                        || card.dataset.category === cat.id;
                    card.classList.toggle('is-hidden', !show);
                    if (show) {
                        card.classList.add('animate-in');
                    }
                });
            });

            filtersContainer.appendChild(btn);
        });
    }
}

/**
 * Populate about section
 */
function populateAboutSection() {
    const { about } = portfolioData;

    const text1 = document.getElementById('about-text-1');
    const text2 = document.getElementById('about-text-2');

    if (text1 && about.paragraphs[0]) {
        text1.textContent = about.paragraphs[0];
    }
    if (text2 && about.paragraphs[1]) {
        text2.textContent = about.paragraphs[1];
    }
}

/**
 * Populate skills
 */
function populateSkills() {
    const { skills } = portfolioData;
    const container = document.getElementById('skills-grid');
    if (!container) return;

    const skillIcons = {
        python: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.03v-2.867s-.109-3.42 3.35-3.42h5.766s3.24.052 3.24-3.148V3.202S18.28 0 11.914 0zM8.708 1.85a1.046 1.046 0 1 1 0 2.092 1.046 1.046 0 0 1 0-2.092z"/><path d="M12.086 24c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752h-5.814v-.826h8.121S24 18.211 24 12.031c0-6.18-3.403-5.96-3.403-5.96h-2.03v2.867s.109 3.42-3.35 3.42H9.451s-3.24-.052-3.24 3.148v5.292S5.72 24 12.086 24zm3.206-1.85a1.046 1.046 0 1 1 0-2.092 1.046 1.046 0 0 1 0 2.092z"/></svg>`,
        kotlin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M1.3,24l11.4-11.4L24,24H1.3z M0,0h12L0,12.6V0z M12,0L0,12.6V24l12-12l12,12V0H12z"/></svg>`,
        javascript: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/><line x1="12" y1="22" x2="12" y2="15.5"/><polyline points="22 8.5 12 15.5 2 8.5"/></svg>`,
        git: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187"/></svg>`,
        android: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.523 15.341c-.5 0-.904-.404-.904-.904s.404-.904.904-.904.904.404.904.904-.404.904-.904.904m-11.046 0c-.5 0-.904-.404-.904-.904s.404-.904.904-.904.904.404.904.904-.404.904-.904.904m11.4-6.057l1.96-3.394c.108-.188.044-.428-.144-.536-.188-.108-.428-.043-.536.144l-1.986 3.439C15.584 8.27 13.863 7.87 12 7.87c-1.863 0-3.584.4-5.17 1.067L4.844 5.498c-.108-.187-.348-.252-.536-.144-.188.108-.252.348-.144.536l1.96 3.394C2.69 11.081.344 14.543.344 18.5h23.312c0-3.957-2.346-7.419-5.779-9.216z"/></svg>`,
        d3: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.312 12C13.312 5.718 8.22.625 1.937.625v5.156c3.395 0 6.156 2.76 6.156 6.156v.063c0 3.395-2.76 6.156-6.156 6.156v5.156c6.282 0 11.375-5.092 11.375-11.375v-.063z"/></svg>`,
        ai: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="3"/><path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z"/></svg>`,
        nlp: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
        llm: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>`,
        compose: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>`,
        streamlit: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.57 2.15a.72.72 0 0 0-.72 0l-9.6 5.54a.72.72 0 0 0 0 1.25l9.6 5.54a.72.72 0 0 0 .72 0l9.6-5.54a.72.72 0 0 0 0-1.25z"/></svg>`,
        pandas: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="4" y="2" width="4" height="8" rx="1"/><rect x="4" y="14" width="4" height="8" rx="1"/><rect x="10" y="6" width="4" height="12" rx="1"/><rect x="16" y="2" width="4" height="8" rx="1"/><rect x="16" y="14" width="4" height="8" rx="1"/></svg>`,
        aws: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/><path d="M8 15c2.5 1.8 5.5 1.8 8 0"/><polyline points="15 13.5 16.5 15 15 16.5"/></svg>`,
        sql: `<svg viewBox="0 0 24 24" fill="currentColor"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
        docker: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.82 17.275c-.684 0-1.304-.264-1.74-.756-.552-.607-.736-1.483-.52-2.463.02-.092.195-.793.86-1.603.398-.484.94-.924 1.612-1.31a6.323 6.323 0 0 1 1.14-.523c-.148-.18-.28-.37-.398-.565-.552-.913-.654-1.926-.287-2.856.31-.786.91-1.398 1.696-1.727.24-.1.495-.17.76-.21.54-.082 1.09-.04 1.64.124.187.056.37.126.547.21-.18-.43-.27-.9-.27-1.4 0-.97.35-1.87.98-2.54.67-.7 1.57-1.1 2.54-1.14h.14c.97 0 1.87.35 2.54.99.7.67 1.1 1.58 1.14 2.55.04.78-.17 1.52-.56 2.15.62-.25 1.29-.38 2-.38 1.1 0 2.12.38 2.96 1.07.92.75 1.54 1.84 1.7 2.99.02.14.03.28.03.42 0 .34-.04.67-.1 1-.16.76-.5 1.48-.99 2.09-.54.67-1.24 1.2-2.04 1.54-.73.31-1.52.48-2.33.5h-.1c-.95.02-9.36.02-11.93 0z"/></svg>`,
        cloud: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>`,
        shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`,
        terminal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
        chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,
        code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`
    };

    const categoryLabels = {
        genai: 'GenAI & Agents',
        ml_data: 'ML, NLP & Data',
        cloud_ops: 'Cloud & Infrastructure',
        dev: 'Languages & Frameworks'
    };

    const grouped = {};
    skills.forEach(skill => {
        const key = skill.category || 'other';
        if (!grouped[key]) grouped[key] = [];
        grouped[key].push(skill);
    });

    Object.keys(categoryLabels).forEach(key => {
        if (!grouped[key] || !grouped[key].length) return;
        const groupEl = document.createElement('div');
        groupEl.className = 'skill-group';
        groupEl.innerHTML = `
            <span class="skill-group-label">${categoryLabels[key]}</span>
            <div class="skill-group-items">
                ${grouped[key].map(skill => `
                    <div class="skill-item">
                        <div class="skill-icon">${skillIcons[skill.icon] || ''}</div>
                        <span class="skill-name">${skill.name}</span>
                    </div>
                `).join('')}
            </div>
        `;
        container.appendChild(groupEl);
    });
}

/**
 * Populate publications
 */
function populatePublications() {
    const { publications } = portfolioData;
    const container = document.getElementById('publications-grid');
    if (!container) return;

    publications.forEach((pub, index) => {
        const el = document.createElement('article');
        el.className = 'publication-card';
        el.style.animationDelay = `${index * 0.1}s`;

        const externalSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`;

        el.innerHTML = `
            <div class="publication-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            </div>
            <div class="publication-content">
                <div class="publication-meta">
                    <span class="publication-journal">${pub.journal}</span>
                    <span class="publication-year">${pub.year}</span>
                    ${pub.badge ? `<span class="publication-badge">${pub.badge}</span>` : ''}
                </div>
                <h3 class="publication-title">${pub.title}</h3>
                <p class="publication-description">${pub.description}</p>
                <div class="publication-tags">
                    ${pub.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
            <div class="publication-actions">
                <a href="${pub.url}" target="_blank" rel="noopener noreferrer" class="publication-link">
                    <span>${pub.linkLabel || 'Read'}</span>
                    ${externalSvg}
                </a>
                ${pub.secondaryUrl ? `
                    <a href="${pub.secondaryUrl}" target="_blank" rel="noopener noreferrer" class="publication-link secondary">
                        <span>${pub.secondaryLabel || 'Preprint'}</span>
                        ${externalSvg}
                    </a>
                ` : ''}
            </div>
        `;
        container.appendChild(el);
    });
}

/**
 * Populate ways to collaborate (Contact section)
 */
function populateCollaborations() {
    const { collaborations, personal } = portfolioData;
    const container = document.getElementById('collaborations-grid');
    if (!container || !collaborations) return;

    const collabIcons = {
        mic: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`,
        compass: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
        build: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
        network: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`
    };

    const arrowSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;
    const chevronSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`;

    collaborations.forEach((item, index) => {
        const card = document.createElement('article');
        card.className = 'collab-card';
        card.style.animationDelay = `${index * 0.08}s`;

        const mailHref = `mailto:${personal.email}?subject=${encodeURIComponent(item.subject)}`;
        const topicsHtml = Array.isArray(item.topics) && item.topics.length
            ? `<div class="collab-topics">${item.topics.map(topic => `<span class="tag">${topic}</span>`).join('')}</div>`
            : '';

        const hasTalks = Array.isArray(item.sampleTalks) && item.sampleTalks.length > 0;
        const drawerId = `collab-talks-${item.number}`;
        const talksDrawerHtml = hasTalks ? `
            <div class="collab-talks-drawer" id="${drawerId}" hidden>
                <ul class="collab-talks-list">
                    ${item.sampleTalks.map((talk, idx) => {
                        const talkHref = `mailto:${personal.email}?subject=${encodeURIComponent(`Speaking Inquiry: ${talk.title}`)}`;
                        return `
                            <li class="collab-talk-item">
                                <a href="${talkHref}" class="collab-talk-link">
                                    <span class="collab-talk-index">0${idx + 1}</span>
                                    <span class="collab-talk-body">
                                        <span class="collab-talk-title">${talk.title}</span>
                                        <span class="collab-talk-format">${talk.format}</span>
                                    </span>
                                </a>
                            </li>
                        `;
                    }).join('')}
                </ul>
                ${item.venues ? `<p class="collab-venues">${item.venues}</p>` : ''}
            </div>
        ` : '';

        card.innerHTML = `
            <div class="collab-header">
                <div class="collab-icon">${collabIcons[item.icon] || ''}</div>
                <div class="collab-meta">
                    <span class="collab-number">${item.number}</span>
                    <span class="collab-badge">${item.badge}</span>
                </div>
            </div>
            <h3 class="collab-title">${item.title}</h3>
            <p class="collab-description">${item.description}</p>
            ${topicsHtml}
            <div class="collab-footer">
                <a href="${mailHref}" class="collab-link">
                    <span>${item.ctaLabel}</span>
                    ${arrowSvg}
                </a>
                ${hasTalks ? `
                    <button type="button" class="collab-talks-toggle" aria-expanded="false" aria-controls="${drawerId}">
                        <span>Sample talks (${item.sampleTalks.length})</span>
                        ${chevronSvg}
                    </button>
                ` : ''}
            </div>
            ${talksDrawerHtml}
        `;

        if (hasTalks) {
            const toggleBtn = card.querySelector('.collab-talks-toggle');
            const drawer = card.querySelector('.collab-talks-drawer');
            if (toggleBtn && drawer) {
                toggleBtn.addEventListener('click', () => {
                    const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
                    toggleBtn.setAttribute('aria-expanded', String(!isOpen));
                    drawer.hidden = isOpen;
                    card.classList.toggle('is-open', !isOpen);
                });
            }
        }

        container.appendChild(card);
    });
}

/**
 * Contact card interactive actions (one-click Copy Email)
 */
function initializeContactActions() {
    const copyBtn = document.getElementById('copy-email-btn');
    if (!copyBtn) return;

    const email = portfolioData.personal.email;
    const label = copyBtn.querySelector('.copy-label');
    let resetTimer = null;

    const markCopied = () => {
        copyBtn.classList.add('is-copied');
        if (label) label.textContent = 'Copied!';
        if (resetTimer) clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
            copyBtn.classList.remove('is-copied');
            if (label) label.textContent = 'Copy';
        }, 2000);
    };

    const fallbackCopy = (text) => {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        try {
            document.execCommand('copy');
            markCopied();
        } finally {
            document.body.removeChild(textarea);
        }
    };

    copyBtn.addEventListener('click', async () => {
        if (navigator.clipboard && window.isSecureContext) {
            try {
                await navigator.clipboard.writeText(email);
                markCopied();
                return;
            } catch (_) {
                // Fall back to execCommand below
            }
        }
        fallbackCopy(email);
    });
}

/**
 * App UI Preview Lightbox Modal
 */
function initializePreviewModal() {
    const modal = document.getElementById('preview-modal');
    if (!modal) return;

    const closeBtn = document.getElementById('preview-modal-close');
    const imgEl = document.getElementById('preview-modal-img');
    const titleEl = document.getElementById('preview-modal-title');
    const platformEl = document.getElementById('preview-modal-platform');
    const noteEl = document.getElementById('preview-modal-note');
    const playLink = document.getElementById('preview-modal-play');
    const requestLink = document.getElementById('preview-modal-request');

    let lastFocusedTrigger = null;

    const openModal = (item, trigger) => {
        lastFocusedTrigger = trigger || null;
        titleEl.textContent = item.title;
        platformEl.textContent = item.platform || 'App Preview';
        imgEl.src = item.previewImage;
        imgEl.alt = `${item.title} interface preview`;
        noteEl.textContent = item.previewNote || item.description;

        if (item.downloadFile) {
            playLink.href = item.downloadFile;
            playLink.hidden = false;
        } else {
            playLink.hidden = true;
        }

        requestLink.href = `mailto:${portfolioData.personal.email}?subject=${encodeURIComponent(`Beta Access Request: ${item.title}`)}`;

        modal.hidden = false;
        document.body.style.overflow = 'hidden';
        if (closeBtn) closeBtn.focus();
    };

    const closeModal = () => {
        if (modal.hidden) return;
        modal.hidden = true;
        document.body.style.overflow = '';
        if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
            lastFocusedTrigger.focus();
        }
    };

    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('[data-preview-id]');
        if (trigger) {
            const id = trigger.getAttribute('data-preview-id');
            const item = portfolioData.featuredWork.find(w => w.id === id);
            if (item && item.previewImage) {
                openModal(item, trigger);
            }
            return;
        }
        if (e.target.closest('[data-close-modal]')) {
            closeModal();
        }
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.hidden) {
            closeModal();
        }
    });
}

/**
 * Navigation functionality
 */
function initializeNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');

    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        if (currentScroll > lastScroll && currentScroll > 300) {
            navbar.classList.add('hidden');
        } else {
            navbar.classList.remove('hidden');
        }
        lastScroll = currentScroll;
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-link');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            if (window.pageYOffset >= section.offsetTop - 200) {
                current = section.getAttribute('id');
            }
        });
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });
}

/**
 * Scroll animations
 */
function initializeScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.section-header, .project-card, .app-card, .publication-card, .about-content, .contact-card, .service-card, .collab-card').forEach(el => {
        el.classList.add('animate-target');
        observer.observe(el);
    });
}

/**
 * Parallax effects
 */
function initializeParallax() {
    const orbs = document.querySelectorAll('.gradient-orb');
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        orbs.forEach((orb, i) => {
            orb.style.transform = `translateY(${scrollY * (i + 1) * 0.05}px)`;
        });
    });
}

/**
 * Image loading - fade in when loaded
 */
function initializeImageLoading() {
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        if (img.complete) {
            img.classList.add('loaded');
        } else {
            img.addEventListener('load', () => {
                img.classList.add('loaded');
            });
        }
    });

    const timelineFrame = document.querySelector('.about-timeline-frame');
    if (timelineFrame) {
        const scrollToPresent = () => {
            if (timelineFrame.scrollWidth > timelineFrame.clientWidth) {
                timelineFrame.scrollLeft = timelineFrame.scrollWidth;
            }
        };
        const timelineImg = timelineFrame.querySelector('img');
        if (timelineImg && !timelineImg.complete) {
            timelineImg.addEventListener('load', scrollToPresent, { once: true });
        }
        requestAnimationFrame(scrollToPresent);
    }
}
