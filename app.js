/* ==========================================================================
   Daniel Pavela — Portfolio Interactions & Blueprint Diagrams
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  // Minimal architectural SVG diagrams (theme-aware via CSS custom properties)
  const DIAGRAMS = {
    anchr: `
      <svg viewBox="0 0 420 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="20" y="20" width="380" height="180" rx="14" stroke="var(--diagram-line)" stroke-dasharray="4 4"/>
        <ellipse cx="210" cy="112" rx="146" ry="64" stroke="var(--accent)" stroke-opacity="0.4" stroke-width="1.2"/>
        <ellipse cx="210" cy="112" rx="102" ry="44" stroke="var(--diagram-line)" stroke-width="1"/>
        <rect x="78" y="64" width="76" height="92" rx="8" fill="var(--surface)" stroke="var(--diagram-ink)" stroke-width="1.3" transform="rotate(-7 116 110)"/>
        <rect x="266" y="64" width="76" height="92" rx="8" fill="var(--surface)" stroke="var(--diagram-ink)" stroke-width="1.3" transform="rotate(7 304 110)"/>
        <rect x="160" y="48" width="100" height="122" rx="10" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.8"/>
        <circle cx="210" cy="96" r="18" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.3"/>
        <path d="M178 142c10-16 20-20 32-10 12 10 22-8 32-14" stroke="var(--diagram-ink)" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M180 156h60" stroke="var(--diagram-line)" stroke-width="2" stroke-linecap="round"/>
        <circle cx="116" cy="110" r="9" stroke="var(--amber)" stroke-width="1.3" fill="var(--amber-soft)"/>
        <path d="M286 110h36M292 102v16M304 97v26M316 104v12" stroke="var(--amber)" stroke-width="1.6" stroke-linecap="round"/>
      </svg>`,

    radar: `
      <svg viewBox="0 0 420 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="28" y="26" width="222" height="168" rx="12" fill="var(--surface)" stroke="var(--diagram-ink)" stroke-width="1.3"/>
        <rect x="44" y="44" width="66" height="8" rx="4" fill="var(--accent)"/>
        <rect x="44" y="60" width="142" height="6" rx="3" fill="var(--diagram-line)"/>
        <polyline points="44,154 78,136 108,144 138,108 168,120 198,84 232,96" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="198" cy="84" r="4.5" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
        <circle cx="138" cy="108" r="3.5" fill="var(--amber)"/>
        <line x1="44" y1="168" x2="232" y2="168" stroke="var(--diagram-line)"/>
        <rect x="268" y="26" width="124" height="76" rx="10" fill="var(--surface)" stroke="var(--diagram-line)" stroke-width="1.2"/>
        <circle cx="288" cy="48" r="6" fill="var(--amber-soft)" stroke="var(--amber)"/>
        <rect x="302" y="45" width="72" height="6" rx="3" fill="var(--diagram-ink)"/>
        <rect x="282" y="65" width="92" height="5" rx="2.5" fill="var(--diagram-line)"/>
        <rect x="282" y="77" width="64" height="5" rx="2.5" fill="var(--diagram-line)"/>
        <rect x="268" y="118" width="124" height="76" rx="10" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.3"/>
        <rect x="282" y="135" width="54" height="7" rx="3.5" fill="var(--accent)"/>
        <rect x="282" y="151" width="94" height="5" rx="2.5" fill="var(--diagram-line)"/>
        <rect x="282" y="163" width="78" height="5" rx="2.5" fill="var(--diagram-line)"/>
      </svg>`,

    normie: `
      <svg viewBox="0 0 380 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="132" y="16" width="116" height="168" rx="20" fill="var(--surface)" stroke="var(--diagram-ink)" stroke-width="1.8"/>
        <rect x="169" y="25" width="42" height="7" rx="3.5" fill="var(--diagram-line)"/>
        <circle cx="190" cy="70" r="24" stroke="var(--accent)" stroke-width="1.5" fill="var(--accent-soft)"/>
        <ellipse cx="190" cy="70" rx="10" ry="24" stroke="var(--accent)" stroke-width="1.2"/>
        <line x1="166" y1="70" x2="214" y2="70" stroke="var(--accent)" stroke-width="1.2"/>
        <rect x="148" y="106" width="84" height="22" rx="6" fill="var(--surface-subtle)" stroke="var(--diagram-line)"/>
        <rect x="148" y="136" width="84" height="22" rx="6" fill="var(--surface-subtle)" stroke="var(--diagram-line)"/>
        <rect x="44" y="54" width="68" height="44" rx="8" fill="var(--surface)" stroke="var(--diagram-line)"/>
        <rect x="54" y="68" width="40" height="5" rx="2.5" fill="var(--amber)"/>
        <rect x="54" y="80" width="48" height="4" rx="2" fill="var(--diagram-line)"/>
        <rect x="268" y="104" width="68" height="44" rx="8" fill="var(--surface)" stroke="var(--diagram-line)"/>
        <rect x="278" y="118" width="40" height="5" rx="2.5" fill="var(--accent)"/>
        <rect x="278" y="130" width="48" height="4" rx="2" fill="var(--diagram-line)"/>
        <path d="M112 76h20M248 126h20" stroke="var(--diagram-line)" stroke-dasharray="3 3"/>
      </svg>`,

    aigument: `
      <svg viewBox="0 0 380 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="80" cy="78" r="24" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
        <text x="80" y="82" text-anchor="middle" fill="var(--accent)" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="700">PRO</text>
        <circle cx="300" cy="78" r="24" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.6"/>
        <text x="300" y="82" text-anchor="middle" fill="var(--amber)" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="700">CON</text>
        <rect x="118" y="42" width="144" height="30" rx="8" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.2"/>
        <rect x="132" y="54" width="102" height="5" rx="2.5" fill="var(--diagram-ink)" fill-opacity="0.7"/>
        <rect x="118" y="84" width="144" height="30" rx="8" fill="var(--surface)" stroke="var(--amber)" stroke-width="1.2"/>
        <rect x="148" y="96" width="100" height="5" rx="2.5" fill="var(--diagram-ink)" fill-opacity="0.7"/>
        <rect x="118" y="126" width="144" height="30" rx="8" fill="var(--surface)" stroke="var(--diagram-line)" stroke-width="1.2"/>
        <rect x="132" y="138" width="84" height="5" rx="2.5" fill="var(--diagram-line)"/>
        <path d="M104 68l14-8M276 86l-14 10" stroke="var(--diagram-line)" stroke-width="1.2"/>
      </svg>`,

    rover: `
      <svg viewBox="0 0 380 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M24 156c70-8 140-4 210 0s100-6 122-4" stroke="var(--diagram-line)" stroke-width="1.4" stroke-dasharray="5 4"/>
        <rect x="108" y="76" width="146" height="44" rx="8" fill="var(--surface)" stroke="var(--diagram-ink)" stroke-width="1.6"/>
        <rect x="126" y="88" width="60" height="20" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.2"/>
        <path d="M222 76V46h32" stroke="var(--diagram-ink)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="258" cy="46" r="8" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.4"/>
        <path d="M128 120l-16 26M180 120v26M232 120l16 26" stroke="var(--diagram-ink)" stroke-width="2" stroke-linecap="round"/>
        <circle cx="108" cy="148" r="14" fill="var(--surface)" stroke="var(--diagram-ink)" stroke-width="1.8"/>
        <circle cx="180" cy="148" r="14" fill="var(--surface)" stroke="var(--diagram-ink)" stroke-width="1.8"/>
        <circle cx="252" cy="148" r="14" fill="var(--surface)" stroke="var(--diagram-ink)" stroke-width="1.8"/>
        <circle cx="108" cy="148" r="4" fill="var(--accent)"/>
        <circle cx="180" cy="148" r="4" fill="var(--accent)"/>
        <circle cx="252" cy="148" r="4" fill="var(--accent)"/>
      </svg>`,

    cloud: `
      <svg viewBox="0 0 380 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="44" y="72" width="66" height="52" rx="8" fill="var(--surface)" stroke="var(--diagram-ink)" stroke-width="1.3"/>
        <text x="77" y="96" text-anchor="middle" fill="var(--ink)" font-family="Plus Jakarta Sans, sans-serif" font-size="9" font-weight="700">API GW</text>
        <text x="77" y="110" text-anchor="middle" fill="var(--ink-muted)" font-family="Plus Jakarta Sans, sans-serif" font-size="7.5">REST</text>
        <rect x="156" y="42" width="68" height="46" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.4"/>
        <text x="190" y="69" text-anchor="middle" fill="var(--accent)" font-family="Plus Jakarta Sans, sans-serif" font-size="9" font-weight="700">LAMBDA</text>
        <rect x="156" y="112" width="68" height="46" rx="8" fill="var(--surface)" stroke="var(--diagram-line)" stroke-width="1.3"/>
        <text x="190" y="139" text-anchor="middle" fill="var(--ink)" font-family="Plus Jakarta Sans, sans-serif" font-size="9" font-weight="700">S3 / ECS</text>
        <rect x="270" y="72" width="68" height="52" rx="8" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.4"/>
        <text x="304" y="96" text-anchor="middle" fill="var(--amber)" font-family="Plus Jakarta Sans, sans-serif" font-size="9" font-weight="700">DYNAMO</text>
        <text x="304" y="110" text-anchor="middle" fill="var(--ink-muted)" font-family="Plus Jakarta Sans, sans-serif" font-size="7.5">GSI / LSI</text>
        <path d="M110 90l46-24M110 108l46 24M224 65l46 24M224 135l46-24" stroke="var(--diagram-line)" stroke-width="1.5"/>
      </svg>`,

    data: `
      <svg viewBox="0 0 380 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <line x1="60" y1="150" x2="320" y2="150" stroke="var(--diagram-line)" stroke-width="1.3"/>
        <line x1="60" y1="42" x2="60" y2="150" stroke="var(--diagram-line)" stroke-width="1.3"/>
        <rect x="82" y="112" width="22" height="38" rx="3" fill="var(--diagram-line)" fill-opacity="0.65"/>
        <rect x="116" y="92" width="22" height="58" rx="3" fill="var(--accent)" fill-opacity="0.45"/>
        <rect x="150" y="72" width="22" height="78" rx="3" fill="var(--accent)" fill-opacity="0.72"/>
        <rect x="184" y="54" width="22" height="96" rx="3" fill="var(--accent)"/>
        <rect x="218" y="84" width="22" height="66" rx="3" fill="var(--accent)" fill-opacity="0.6"/>
        <rect x="252" y="102" width="22" height="48" rx="3" fill="var(--diagram-line)" fill-opacity="0.7"/>
        <rect x="286" y="120" width="22" height="30" rx="3" fill="var(--diagram-line)" fill-opacity="0.5"/>
        <path d="M84 124C126 96 164 46 196 58c36 14 70 50 112 66" stroke="var(--amber)" stroke-width="2" stroke-linecap="round"/>
      </svg>`,

    uml: `
      <svg viewBox="0 0 380 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="136" y="28" width="108" height="48" rx="6" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/>
        <line x1="136" y1="46" x2="244" y2="46" stroke="var(--accent)"/>
        <text x="190" y="40" text-anchor="middle" fill="var(--accent)" font-family="Plus Jakarta Sans, sans-serif" font-size="8.5" font-weight="700">Repository</text>
        <rect x="148" y="54" width="60" height="4" rx="2" fill="var(--diagram-line)"/>
        <rect x="148" y="64" width="80" height="4" rx="2" fill="var(--diagram-line)"/>
        <rect x="44" y="112" width="96" height="48" rx="6" fill="var(--surface)" stroke="var(--diagram-ink)" stroke-width="1.3"/>
        <line x1="44" y1="130" x2="140" y2="130" stroke="var(--diagram-line)"/>
        <text x="92" y="124" text-anchor="middle" fill="var(--ink)" font-family="Plus Jakarta Sans, sans-serif" font-size="8.5" font-weight="700">Driver</text>
        <rect x="240" y="112" width="96" height="48" rx="6" fill="var(--surface)" stroke="var(--diagram-ink)" stroke-width="1.3"/>
        <line x1="240" y1="130" x2="336" y2="130" stroke="var(--diagram-line)"/>
        <text x="288" y="124" text-anchor="middle" fill="var(--ink)" font-family="Plus Jakarta Sans, sans-serif" font-size="8.5" font-weight="700">BusRoute</text>
        <path d="M164 76L92 112M216 76l72 36M140 136h100" stroke="var(--diagram-line)" stroke-width="1.4"/>
      </svg>`,
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Render Metrics
  function renderMetrics() {
    const el = document.getElementById("metrics-grid");
    if (!el) return;
    el.innerHTML = DATA.metrics
      .map(
        (m) => `
      <div class="metric-cell">
        <div class="metric-value">${escapeHtml(m.value)}${m.accent ? `<span>${escapeHtml(m.accent)}</span>` : ""}</div>
        <div class="metric-label">${escapeHtml(m.label)}</div>
        <div class="metric-sub">${escapeHtml(m.sub)}</div>
      </div>`
      )
      .join("");
  }

  // Render Projects
  let activeProjectFilter = "all";
  function renderProjects(filter = "all") {
    activeProjectFilter = filter;
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    const list =
      filter === "all"
        ? DATA.projects
        : DATA.projects.filter((p) => p.category === filter);

    grid.innerHTML = list
      .map((p) => {
        const isFeatured = p.featured && filter === "all";
        const badgeClass = p.badgeType === "accent" ? "project-badge accent" : "project-badge";
        const hasImage = Boolean(p.image);
        const visualInner = hasImage
          ? `<img class="project-cover" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.imageAlt || p.title)}" loading="lazy" />`
          : DIAGRAMS[p.diagram] || "";
        return `
        <article
          class="project-card${isFeatured ? " featured" : ""}"
          data-project-id="${escapeHtml(p.id)}"
          tabindex="0"
          role="button"
          aria-label="Inspect ${escapeHtml(p.title)} case study"
        >
          <div class="project-visual${hasImage ? " has-image" : ""}">
            ${p.badge ? `<span class="${badgeClass}">${escapeHtml(p.badge)}</span>` : ""}
            ${visualInner}
          </div>
          <div class="project-body">
            <div class="project-meta">
              <span>${escapeHtml(p.categoryLabel)}</span>
              <span>·</span>
              <span>${escapeHtml(p.date)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(p.title)}</h3>
            <p class="project-desc">${escapeHtml(p.shortDesc)}</p>
            <div class="tag-row">
              ${p.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
            </div>
            <div class="project-footer">
              <span>View case study</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </article>`;
      })
      .join("");

    grid.querySelectorAll(".project-card").forEach((card) => {
      const open = () => openModal(card.getAttribute("data-project-id"));
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  // Project Modal
  const modalBackdrop = document.getElementById("project-modal");
  const modalVisual = document.getElementById("modal-visual");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");
  let lastFocused = null;

  function openModal(id) {
    const project = DATA.projects.find((p) => p.id === id);
    if (!project || !modalBackdrop) return;
    lastFocused = document.activeElement;

    if (project.image) {
      modalVisual.classList.add("has-image");
      modalVisual.innerHTML = `<img class="modal-cover" src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt || project.title)}" />`;
    } else {
      modalVisual.classList.remove("has-image");
      modalVisual.innerHTML = DIAGRAMS[project.diagram] || "";
    }
    const linksHtml = (project.links || [])
      .map(
        (l) => `
        <a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
          <span>${escapeHtml(l.label)}</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M7 17 17 7M7 7h10v10" />
          </svg>
        </a>`
      )
      .join("");

    modalBody.innerHTML = `
      <div class="modal-kicker">
        <span>${escapeHtml(project.categoryLabel)}</span>
        <span>${escapeHtml(project.date)}</span>
        ${project.badge ? `<span class="modal-badge">${escapeHtml(project.badge)}</span>` : ""}
      </div>
      <h2 class="modal-title" id="modal-title">${escapeHtml(project.title)}</h2>
      <p class="modal-summary">${escapeHtml(project.summary)}</p>

      <dl class="modal-grid">
        <div>
          <dt>Role</dt>
          <dd>${escapeHtml(project.role)}</dd>
        </div>
        <div>
          <dt>Platform</dt>
          <dd>${escapeHtml(project.platform)}</dd>
        </div>
        <div>
          <dt>Outcome</dt>
          <dd>${escapeHtml(project.outcome)}</dd>
        </div>
      </dl>

      <h3 class="modal-section-label">Key Contributions</h3>
      <ul class="modal-highlights">
        ${project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
      </ul>

      <h3 class="modal-section-label">Technologies</h3>
      <div class="tag-row">
        ${project.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
      </div>

      <div class="modal-actions">
        ${linksHtml}
        <button type="button" class="btn btn-secondary btn-sm" id="modal-done-btn">Close</button>
      </div>
    `;

    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();

    const doneBtn = document.getElementById("modal-done-btn");
    if (doneBtn) doneBtn.addEventListener("click", closeModal);
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop && modalBackdrop.classList.contains("open")) {
      closeModal();
    }
  });

  // Render Achievements
  function renderAchievements() {
    const el = document.getElementById("achievements-list");
    if (!el) return;
    el.innerHTML = DATA.achievements
      .map(
        (a) => `
      <article class="achievement-item${a.highlight ? " highlight" : ""}">
        <div>
          <div class="achievement-top">
            <h3 class="achievement-title">${escapeHtml(a.title)}</h3>
            <span class="achievement-year">${escapeHtml(a.year)}</span>
          </div>
          <div class="achievement-org">${escapeHtml(a.org)}</div>
          <p class="achievement-desc">${escapeHtml(a.desc)}</p>
        </div>
      </article>`
      )
      .join("");
  }

  // Render Experience
  function renderExperience() {
    const el = document.getElementById("experience-timeline");
    if (!el) return;
    el.innerHTML = DATA.experience
      .map(
        (item) => `
      <article class="timeline-item">
        <div class="timeline-date">
          ${escapeHtml(item.period)}
          <span class="timeline-location">${escapeHtml(item.location)}</span>
        </div>
        <div>
          <h3 class="timeline-role">${escapeHtml(item.role)}</h3>
          ${
            item.orgUrl
              ? `<a href="${escapeHtml(item.orgUrl)}" target="_blank" rel="noopener noreferrer" class="timeline-org">${escapeHtml(item.org)} ↗</a>`
              : `<div class="timeline-org">${escapeHtml(item.org)}</div>`
          }
          <ul class="timeline-bullets">
            ${item.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
          </ul>
          <div class="timeline-tags">
            ${item.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  // Render Open Source Repos & Skills
  function renderRepos(repoList = DATA.repos) {
    const el = document.getElementById("repo-grid");
    if (!el) return;
    el.innerHTML = repoList
      .map(
        (r) => `
      <a class="repo-card" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">
        <div class="repo-top">
          <span class="repo-name">${escapeHtml(r.name)}</span>
          <span class="repo-stars" aria-label="${r.stars} stars">★ ${r.stars}</span>
        </div>
        <p class="repo-desc">${escapeHtml(r.desc)}</p>
        <span class="repo-lang">
          <span class="lang-dot" style="background:${escapeHtml(r.langColor || "#1d4ed8")}"></span>
          ${escapeHtml(r.lang || "Code")}
        </span>
      </a>`
      )
      .join("");
  }

  function renderSkills() {
    const el = document.getElementById("skills-grid");
    if (!el) return;
    el.innerHTML = DATA.skills
      .map(
        (s) => `
      <div class="skill-group">
        <h3>${escapeHtml(s.group)}</h3>
        <div class="skill-list">
          ${s.items.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
        </div>
      </div>`
      )
      .join("");
  }

  // Optional live GitHub stats hydration (silent fallback to static data)
  function hydrateGitHub() {
    if (!window.fetch) return;
    fetch("https://api.github.com/users/daniel071")
      .then((res) => (res.ok ? res.json() : null))
      .then((user) => {
        if (!user) return;
        const reposEl = document.getElementById("gh-repos");
        const followersEl = document.getElementById("gh-followers");
        if (reposEl && typeof user.public_repos === "number") {
          reposEl.textContent = String(user.public_repos);
        }
        if (followersEl && typeof user.followers === "number") {
          followersEl.textContent = String(user.followers);
        }
      })
      .catch(() => {});

    // Hydrate star counts per featured repository (personal + team org repos)
    Promise.all(
      DATA.repos.map((local) => {
        if (!local.fullName) return Promise.resolve(local);
        return fetch(`https://api.github.com/repos/${local.fullName}`)
          .then((res) => (res.ok ? res.json() : null))
          .then((live) =>
            live && typeof live.stargazers_count === "number"
              ? { ...local, stars: live.stargazers_count }
              : local
          )
          .catch(() => local);
      })
    ).then((updated) => renderRepos(updated));
  }

  // Filter Bar wiring
  document.querySelectorAll("#project-filters .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.getAttribute("data-filter");
      if (f === activeProjectFilter) return;
      document.querySelectorAll("#project-filters .filter-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderProjects(f);
    });
  });

  // Theme Toggle
  const themeBtn = document.getElementById("theme-toggle");
  const iconMoon = document.getElementById("icon-moon");
  const iconSun = document.getElementById("icon-sun");

  function syncThemeIcons() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (iconMoon) iconMoon.style.display = isDark ? "none" : "block";
    if (iconSun) iconSun.style.display = isDark ? "block" : "none";
  }

  syncThemeIcons();
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const next = isDark ? "light" : "dark";
      if (next === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      try {
        localStorage.setItem("dp-theme", next);
      } catch (e) {}
      syncThemeIcons();
    });
  }

  // Mobile Menu
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const open = mobileMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Sticky header border + active nav spy
  const header = document.getElementById("site-header");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 12);
    const y = window.scrollY + 130;
    let activeId = "";
    sections.forEach((sec) => {
      if (sec.offsetTop <= y) activeId = sec.id;
    });
    navLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${activeId}`);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Toast helper & Copy Email
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => {
      const email = DATA.profile.email;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(() => showToast(`Copied ${email}`))
          .catch(() => showToast(email));
      } else {
        showToast(email);
      }
    });
  }

  // Scroll Reveal
  function initReveals() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -10px 0px" }
    );
    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.98) {
        el.classList.add("visible");
      } else {
        observer.observe(el);
      }
    });
    // Guarantee sections above viewport also become visible after anchor jumps
    window.addEventListener(
      "scroll",
      () => {
        els.forEach((el) => {
          if (!el.classList.contains("visible") && el.getBoundingClientRect().top < window.innerHeight) {
            el.classList.add("visible");
            observer.unobserve(el);
          }
        });
      },
      { passive: true }
    );
  }

  // Boot
  renderMetrics();
  renderProjects("all");
  renderAchievements();
  renderExperience();
  renderRepos();
  renderSkills();
  initReveals();
  hydrateGitHub();
})();
