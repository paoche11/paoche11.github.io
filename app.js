const icons = {
  pin: '<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
  github: '<path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7M15 22v-3.3a2.9 2.9 0 0 0-.8-2.3c2.7-.3 5.6-1.3 5.6-6A4.7 4.7 0 0 0 18.5 7a4.4 4.4 0 0 0-.1-3.3s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.6 3.4 5.6 3.7 5.6 3.7A4.4 4.4 0 0 0 5.5 7 4.7 4.7 0 0 0 4.2 10.4c0 4.7 2.9 5.7 5.6 6a2.9 2.9 0 0 0-.8 2.3V22"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  'arrow-up-right': '<path d="M7 17 17 7M7 7h10v10"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  moon: '<path d="M20.9 13a9 9 0 0 1-9.9-9.9A9 9 0 1 0 20.9 13Z"/>',
  school: '<path d="m2 9 10-5 10 5-10 5Z"/><path d="M6 11v6c4 3 8 3 12 0v-6M22 9v8"/>',
  award: '<circle cx="12" cy="8" r="5"/><path d="m8 12-2 9 6-3 6 3-2-9M10 8l1.3 1.3L14 6.5"/>',
  quote: '<path d="M10 5H4v7h4c0 3-1 4-3 5M20 5h-6v7h4c0 3-1 4-3 5"/>',
  code: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16"/>',
  layers: '<path d="m3 8 9-5 9 5-9 5Zm0 5 9 5 9-5M3 18l9 5 9-5"/>',
  safety: '<path d="M12 2 3 6v6c0 6 9 10 9 10s9-4 9-10V6Z"/><path d="m8 12 3 3 5-6"/>',
  fingerprint: '<path d="M7 5a8 8 0 0 1 13 6m-18 1a10 10 0 0 1 1-4m3 11a13 13 0 0 0 2-8 4 4 0 0 1 8 0c0 5 0 7 3 10M3 17a14 14 0 0 0 1-6 8 8 0 0 1 1-4m7 4c0 4-1 8-3 11m7-5 1 5"/>'
};
function icon(name) { return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.file}</svg>`; }
function escapeHTML(value) { return String(value ?? '').replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character])); }
const publicationTypes = {
  diffusion: 'Diffusion models',
  detection: 'Content detection',
  reasoning: 'Model safety',
  vision: 'Computer vision'
};
const rankStyles = {
  'CCF-A': 'a',
  'CCF-B': 'b',
  'CCF-C': 'c',
  'EI': 'ei',
  'SCI Q1': 'q1'
};
const publicationResources = {
  stediff:{paper:'https://openreview.net/forum?id=O02qsgSUtY',code:'https://github.com/paoche11/STEDiff',image:'assets/stediff.webp'},
  gungnir:{paper:'https://arxiv.org/abs/2502.20650',code:'https://github.com/paoche11/Gungnir',image:'assets/gungnir.webp'},
  'control-controlnet':{paper:'https://doi.org/10.1007/978-981-96-7005-5_18',code:'https://github.com/paoche11/ControlNetBackdoor',image:'assets/control-controlnet.webp'},
  'porous-materials':{paper:'https://doi.org/10.1016/j.conbuildmat.2026.145434'},
  'sg-lsba':{code:'https://github.com/paoche11/SG-LSBA'},
  'hld-detr':{paper:'https://doi.org/10.1007/978-981-96-9856-1_37'},
  'bad-posediff':{paper:'https://doi.org/10.1109/trustcom66490.2025.00303'},
  parasite:{paper:'https://doi.org/10.1145/3789456.3789470',code:'https://github.com/paoche11/Parasite'},
  'safety-aware-reasoning':{paper:'https://neurips.cc/virtual/2026/poster/148785'}
};
let publicationMode = 'selected';
let searchQuery = '';
let toastTimeout;
const content = window.PROFILE_CONTENT;
const external = 'target="_blank" rel="noopener noreferrer"';

function renderProfile() {
  const profile = content;
  document.getElementById('profile-role').textContent = profile.role;
  document.getElementById('profile-affiliation').innerHTML = escapeHTML(profile.affiliation).replace(' · ', '<br>');
  document.getElementById('profile-location').textContent = profile.location;
  const highlights = ['Great Bay University', 'Shanghai Polytechnic University'];
  document.getElementById('about-copy').innerHTML = profile.about.map(paragraph => {
    let text = escapeHTML(paragraph);
    highlights.forEach(term => { text = text.replace(term, `<strong>${term}</strong>`); });
    return `<p>${text}</p>`;
  }).join('');
  document.getElementById('research-grid').innerHTML = profile.research.map((research,index) => `<article class="research-card"><div class="research-symbol">${icon(['layers','safety','fingerprint'][index])}</div><h3>${escapeHTML(research.title)}</h3><p>${escapeHTML(research.description)}</p></article>`).join('');
  document.getElementById('experience-list').innerHTML = profile.experience.map((item, index) => `
    <article class="experience-card" data-kind="${escapeHTML(item.kind)}" aria-labelledby="experience-card-${index}">
      <div class="experience-card-top">
        <span class="experience-category">${icon(item.kind === 'research' ? 'layers' : 'safety')}${escapeHTML(item.label)}</span>
        <span class="experience-period">${escapeHTML(item.period)}</span>
      </div>
      <h3 id="experience-card-${index}">${escapeHTML(item.org)}</h3>
      ${item.unit ? `<p class="experience-unit">${escapeHTML(item.unit)}</p>` : ''}
      <p class="experience-role">${escapeHTML(item.role)}</p>
      <ul class="experience-points" role="list">
        ${item.bullets.map(point => `<li>${escapeHTML(point)}</li>`).join('')}
      </ul>
    </article>
  `).join('');
  document.getElementById('education-list').innerHTML = profile.education.map(item => `
    <article class="education-item">
      <span class="education-icon">${icon('school')}</span>
      <div>
        <h3>${escapeHTML(item.school)}</h3>
        <p>${escapeHTML(item.degree)}</p>
        ${item.period ? `<time>${escapeHTML(item.period)}</time>` : ''}
      </div>
    </article>
  `).join('');
  updateThemeButton();
  renderPublications();
}

function publicationHTML(publication) {
  const resources = publicationResources[publication.id] || {};
  const authors = publication.authors.map(author => author === 'Yu Pan' ? `<strong>Yu Pan${publication.equal ? '*' : ''}</strong>` : escapeHTML(author) + (publication.equal && author === 'Lei Zhang' ? '*' : '')).join(', ');
  const venue = publication.status === 'review' ? 'Under review' : publication.venue;
  const rank = rankStyles[publication.rank]
    ? `<span class="rank-badge rank-${rankStyles[publication.rank]}">${escapeHTML(publication.rank)}</span>`
    : '';
  const title = resources.paper ? `<a href="${resources.paper}" ${external}>${escapeHTML(publication.title)}</a>` : escapeHTML(publication.title);
  const figure = resources.image ? `<a class="publication-visual" href="${resources.paper || resources.code}" ${external} aria-label="${escapeHTML(publication.title)}"><img src="${resources.image}" alt="${escapeHTML(publication.title)} — Figure from the official paper repository" loading="lazy" width="300" height="220"><span class="visual-label">${publication.id === 'stediff' ? 'STEDiff' : publication.id === 'gungnir' ? 'Gungnir' : 'Control ControlNet'} / Paper figure</span></a>` : '';
  const links = [resources.paper ? `<a href="${resources.paper}" ${external}>${icon('file')}Paper ↗</a>` : '',resources.code ? `<a href="${resources.code}" ${external}>${icon('code')}Code ↗</a>` : '',`<button data-cite="${publication.id}" aria-label="Cite ${escapeHTML(publication.title)}">${icon('quote')}Cite</button>`].join('');
  const reviewNote = publication.status === 'review' && !resources.paper && !resources.code
    ? `<span class="unavailable">Manuscript under review</span>`
    : '';
  return `<article class="publication${resources.image ? '' : ' compact'}" data-publication="${publication.id}">${figure}<div class="publication-content"><div class="publication-meta"><span class="venue-badge${publication.status === 'review' ? ' review' : ''}">${escapeHTML(venue)}</span>${rank}<span class="pub-type">${publicationTypes[publication.type]}</span></div><h3>${title}</h3><p class="publication-authors">${authors}</p><div class="publication-links">${links}${reviewNote}</div></div></article>`;
}

function renderPublications() {
  const byMode = {
    selected: content.publications.filter(publication => publication.featured),
    all: content.publications,
    review: content.publications.filter(publication => publication.status === 'review')
  };
  let publications = byMode[publicationMode];
  if (searchQuery.trim()) {
    const query = searchQuery.toLocaleLowerCase().trim();
    publications = publications.filter(publication => `${publication.title} ${publication.authors.join(' ')} ${publication.venue} ${publication.year || ''} ${publication.rank || ''} ${publicationTypes[publication.type]}`.toLocaleLowerCase().includes(query));
  }
  const list = document.getElementById('publication-list');
  if (publications.length === 0) list.innerHTML = `<p class="empty-state">No publications match your search.</p>`;
  else if (publicationMode === 'all') {
    const published = publications.filter(publication => publication.status === 'published');
    const review = publications.filter(publication => publication.status === 'review');
    list.innerHTML = (published.length ? `<p class="publication-group-label">Published &amp; accepted · ${published.length}</p>${published.map(publicationHTML).join('')}` : '') + (review.length ? `<p class="publication-group-label">Manuscripts under review · ${review.length}</p>${review.map(publicationHTML).join('')}` : '');
  } else list.innerHTML = publications.map(publicationHTML).join('');
  document.querySelectorAll('[data-pub-mode]').forEach(button => {
    const selected = button.dataset.pubMode === publicationMode;
    button.hidden = button.dataset.pubMode === 'review' && byMode.review.length === 0;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
    button.querySelector('.tab-count').textContent = byMode[button.dataset.pubMode].length;
  });
  document.getElementById('view-all').hidden = publicationMode === 'all';
}

function updateThemeButton() {
  const isDark = document.documentElement.dataset.theme === 'dark';
  const button = document.getElementById('theme-toggle');
  button.innerHTML = icon(isDark ? 'sun' : 'moon');
  const label = isDark ? 'Switch to light theme' : 'Switch to dark theme';
  button.setAttribute('aria-label', label);
  button.title = label;
  document.querySelector('meta[name="theme-color"]').content = isDark ? '#101b33' : '#edf5ff';
}
function showToast(message) {
  const toast = document.getElementById('toast');
  clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.classList.add('visible');
  toastTimeout = setTimeout(() => toast.classList.remove('visible'), 2600);
}
async function writeCitation(citation) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(citation);
      return true;
    }
  } catch (_) {
    // Some browsers reject clipboard access even when the API is available.
  }

  const focusedElement = document.activeElement;
  const field = document.createElement('textarea');
  field.value = citation;
  field.readOnly = true;
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.append(field);
  try {
    field.focus({preventScroll: true});
    field.select();
    return document.execCommand('copy');
  } catch (_) {
    return false;
  } finally {
    field.remove();
    focusedElement?.focus({preventScroll: true});
  }
}

async function copyCitation(publicationId) {
  const publication = content.publications.find(item => item.id === publicationId);
  if (!publication) return;
  const paper = publicationResources[publicationId]?.paper;
  const citation = `${publication.authors.join(', ')}. ${publication.title}. ${publication.venue}.${paper ? ` ${paper}` : ''}`;
  if (await writeCitation(citation)) showToast('Citation copied to clipboard');
  else window.prompt('Please copy the citation below:', citation);
}

document.querySelectorAll('[data-icon]').forEach(node => { node.innerHTML = icon(node.dataset.icon); });
document.getElementById('theme-toggle').addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('yp-theme', theme); } catch (_) {}
  updateThemeButton();
});
document.querySelectorAll('[data-pub-mode]').forEach(button => button.addEventListener('click', () => { publicationMode = button.dataset.pubMode; renderPublications(); }));
document.getElementById('view-all').addEventListener('click', () => { publicationMode = 'all'; searchQuery = ''; document.getElementById('publication-search').value = ''; renderPublications(); document.getElementById('publications').scrollIntoView({behavior:'smooth'}); });
document.getElementById('search-toggle').addEventListener('click', () => {
  const panel = document.getElementById('search-panel');
  panel.hidden = !panel.hidden;
  document.getElementById('search-toggle').setAttribute('aria-expanded', String(!panel.hidden));
  if (!panel.hidden) document.getElementById('publication-search').focus();
  else { searchQuery = ''; document.getElementById('publication-search').value = ''; renderPublications(); }
});
document.getElementById('publication-search').addEventListener('input', event => {
  searchQuery = event.target.value;
  if (searchQuery && publicationMode === 'selected') publicationMode = 'all';
  renderPublications();
});
document.getElementById('clear-search').addEventListener('click', () => { searchQuery = ''; const input = document.getElementById('publication-search'); input.value = ''; input.focus(); renderPublications(); });
document.getElementById('publication-list').addEventListener('click', event => { const button = event.target.closest('[data-cite]'); if (button) copyCitation(button.dataset.cite); });
let ticking = false;
function updateNavigation() {
  const ids = ['about','research','publications','experience'];
  let current = ids[0];
  for (const id of ids) if (document.getElementById(id).getBoundingClientRect().top <= 180) current = id;
  document.querySelectorAll('[data-nav]').forEach(link => { const active = link.dataset.nav === current; link.classList.toggle('active', active); if (active) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current'); });
  ticking = false;
}
window.addEventListener('scroll', () => { if (!ticking) { window.requestAnimationFrame(updateNavigation); ticking = true; } }, {passive:true});
renderProfile();
updateNavigation();

if ('IntersectionObserver' in window) {
  const stickerObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio >= 0.55) entry.target.classList.add('is-in-view');
      if (entry.intersectionRatio <= 0.25) entry.target.classList.remove('is-in-view');
    }
  }, { threshold: [0.25, 0.55] });

  document.querySelectorAll('.shark-print').forEach(sticker => stickerObserver.observe(sticker));
}
