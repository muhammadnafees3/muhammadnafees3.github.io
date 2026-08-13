const menuBtn = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

menuBtn?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.main-nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn?.setAttribute('aria-expanded', 'false');
  });
});

function projectCard(project) {
  return `
    <article class="project-card reveal">
      <div class="project-media">
        <img src="${project.image}" alt="Google Search Console performance comparison for ${project.name}" loading="lazy" />
        <button class="zoom-btn" data-image="${project.image}" data-title="${project.name} — Google Search Console evidence">View GSC</button>
      </div>
      <div class="project-body">
        <div class="project-head">
          <span>${project.niche} · ${project.market}</span>
          <button class="project-proof-btn zoom-btn-inline" type="button" data-image="${project.image}" data-title="${project.name} — Google Search Console Evidence" aria-label="View Google Search Console evidence for ${project.name}">↗</button>
        </div>
        <h3>${project.name}</h3>
        <div class="result-grid">
          <div><small>Clicks</small><strong>${project.clicks}</strong></div>
          <div><small>Impressions</small><strong>${project.impressions}</strong></div>
        </div>
        <p>${project.summary}</p>
        <div class="project-scope">${project.scope.map(item => `<span>${item}</span>`).join('')}</div>
        <div class="project-meta-line">Project start: ${project.startDate}</div>
        <span class="evidence-note">Performance figures are shown from the Google Search Console comparison captured in the project record.</span>
      </div>
    </article>
  `;
}

function selectedProjectCard(project) {
  return `
    <article class="selected-project reveal">
      <div class="selected-project-top">
        <div>
          <span class="niche">${project.niche}</span>
          <h3>${project.name}</h3>
          <span class="market">${project.market}</span>
        </div>
        <button class="project-link project-proof-btn" type="button" data-image="${project.image}" data-title="${project.name} — Google Search Console Evidence" aria-label="View Google Search Console evidence for ${project.name}">↗</button>
      </div>
      <div class="selected-results">
        <div><small>Clicks</small><strong>${project.clicks}</strong></div>
        <div><small>Impressions</small><strong>${project.impressions}</strong></div>
      </div>
      <p>${project.summary}</p>
      <div class="project-scope">${project.scope.slice(0, 3).map(item => `<span>${item}</span>`).join('')}</div>
    </article>
  `;
}

const featuredContainer = document.getElementById('featured-projects');
const selectedContainer = document.getElementById('selected-projects');

if (featuredContainer && Array.isArray(portfolioProjects)) {
  featuredContainer.innerHTML = portfolioProjects.filter(project => project.featured).map(projectCard).join('');
}
if (selectedContainer && Array.isArray(portfolioProjects)) {
  selectedContainer.innerHTML = portfolioProjects.filter(project => !project.featured).map(selectedProjectCard).join('');
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

document.getElementById('year').textContent = new Date().getFullYear();

const lightbox = document.querySelector('.lightbox');
const lightboxImg = document.querySelector('.lightbox img');
const lightboxTitle = document.querySelector('.lightbox-title');
const lightboxClose = document.querySelector('.lightbox-close');

function openLightbox(src, title) {
  lightboxImg.src = src;
  lightboxImg.alt = title;
  lightboxTitle.textContent = title;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
  lightboxImg.src = '';
}

document.addEventListener('click', (event) => {
  const btn = event.target.closest('.zoom-btn, .project-proof-btn');
  if (btn) openLightbox(btn.dataset.image, btn.dataset.title);
});

lightboxClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
});
