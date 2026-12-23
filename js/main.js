(function () {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const ICONS = {
    shield:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    target:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
    check:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>',
    briefcase:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/></svg>',
    mobile:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
    gear:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"/></svg>',
    alert:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    users:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>',
  };

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el && text != null) el.textContent = text;
  }

  document.title = `${cfg.companyName} | Cybersecurity Consultancy`;

  setText("company-name", cfg.companyName);
  setText("company-name-footer", cfg.companyName);
  setText("logo-tagline", cfg.logoTagline);
  setText("hero-badge", cfg.foundedLabel);
  setText("hero-headline", cfg.hero.headline);
  setText("hero-subhead", cfg.hero.subhead);
  setText("cta-primary-label", cfg.hero.ctaPrimary);
  setText("cta-secondary-label", cfg.hero.ctaSecondary);

  const asideEl = document.getElementById("hero-aside");
  const aside = cfg.heroAside;
  if (asideEl && aside) {
    const rows = aside.items
      .map(
        (item) =>
          `<li><strong>${escapeHtml(item.label)}</strong><span>${escapeHtml(item.text)}</span></li>`
      )
      .join("");
    asideEl.innerHTML = `
      <h2 class="hero-aside-heading">${escapeHtml(aside.heading)}</h2>
      <ul class="hero-aside-list">${rows}</ul>`;
  }

  const statsEl = document.getElementById("stats-bar");
  if (statsEl) {
    statsEl.innerHTML = cfg.stats
      .map(
        (s) =>
          `<div class="stat-item"><span class="stat-value">${escapeHtml(s.value)}</span><span class="stat-label">${escapeHtml(s.label)}</span></div>`
      )
      .join("");
  }

  const about = cfg.about;
  if (about) {
    setText("about-title", about.title);
    setText("about-lead", about.lead);
    const aboutCopy = document.getElementById("about-paragraphs");
    if (aboutCopy) {
      aboutCopy.innerHTML = about.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    }
    setText("principal-name", about.principal.name);
    setText("principal-title", about.principal.title);
    setText("principal-bio", about.principal.bio);
    const valuesEl = document.getElementById("about-values");
    if (valuesEl) {
      valuesEl.innerHTML = about.values.map((v) => `<li>${escapeHtml(v)}</li>`).join("");
    }

    const achEl = document.getElementById("about-achievements");
    if (achEl && about.achievements && about.achievements.length) {
      achEl.hidden = false;
      achEl.innerHTML = `
        <p class="credentials-label">Achievements</p>
        <ul class="achievement-list">
          ${about.achievements.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}
        </ul>`;
    }

    const credsEl = document.getElementById("credentials");
    if (credsEl && about.credentials && about.credentials.length) {
      credsEl.innerHTML = `
        <p class="credentials-label">Credentials</p>
        ${about.credentials
          .map((c) => {
            const certLine = c.certNo ? `<span class="credential-certno">ID: ${escapeHtml(c.certNo)}</span>` : "";
            const link = c.file
              ? `<a class="btn btn-ghost credential-btn" href="${escapeHtml(c.file)}" target="_blank" rel="noopener">
                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/></svg>
                   View certificate
                 </a>`
              : "";
            return `
          <div class="credential-row">
            <div class="credential-info">
              <strong>${escapeHtml(c.title)}</strong>
              <span>${escapeHtml(c.issuer)} · ${escapeHtml(c.period)}</span>
              ${certLine}
            </div>
            ${link}
          </div>`;
          })
          .join("")}`;
    }
  }

  const servicesEl = document.getElementById("services-grid");
  if (servicesEl) {
    servicesEl.innerHTML = cfg.services
      .map(
        (s) => `
        <article class="service-card">
          <div class="service-icon" aria-hidden="true">${ICONS[s.icon] || ICONS.shield}</div>
          <h3>${escapeHtml(s.title)}</h3>
          <p>${escapeHtml(s.description)}</p>
        </article>`
      )
      .join("");
  }

  const eng = cfg.engagements;
  if (eng) {
    setText("engagements-title", eng.title);
    setText("engagements-intro", eng.intro);
    const listEl = document.getElementById("engagements-list");
    if (listEl) {
      listEl.innerHTML = eng.items
        .map(
          (item) => `
          <article class="engagement-row">
            <div class="engagement-meta">
              <span class="engagement-year">${escapeHtml(item.year)}</span>
              ${item.client ? `<span class="engagement-client">${escapeHtml(item.client)}</span>` : ""}
              <span class="engagement-sector">${escapeHtml(item.sector)}</span>
            </div>
            <h3 class="engagement-service">${escapeHtml(item.service)}</h3>
            <p class="engagement-summary">${escapeHtml(item.summary)}</p>
          </article>`
        )
        .join("");
    }
  }

  const approach = cfg.approach;
  if (approach) {
    setText("approach-title", approach.title);
    const approachEl = document.getElementById("approach-grid");
    if (approachEl) {
      approachEl.innerHTML = approach.steps
        .map(
          (s) => `
          <article class="approach-card">
            <span class="approach-step">${escapeHtml(s.step)}</span>
            <h3>${escapeHtml(s.title)}</h3>
            <p>${escapeHtml(s.text)}</p>
          </article>`
        )
        .join("");
    }
  }

  const testimonialsEl = document.getElementById("testimonials-grid");
  if (testimonialsEl) {
    testimonialsEl.innerHTML = cfg.testimonials
      .map(
        (t) => `
        <article class="testimonial-card">
          <blockquote>${escapeHtml(t.quote)}</blockquote>
          <div class="testimonial-meta">
            <strong>${escapeHtml(t.name)}</strong>
            ${t.title ? `${escapeHtml(t.title)}, ` : ""}${escapeHtml(t.org)} · ${escapeHtml(t.year)}
          </div>
        </article>`
      )
      .join("");
  }

  if (cfg.contact) {
    setText("contact-lead", cfg.contact.lead);
    setText("contact-form-prompt", cfg.contact.formPrompt);
  }

  const blogs = cfg.blogs;
  if (blogs) {
    setText("blogs-title", blogs.title);
    setText("blogs-intro", blogs.intro);
    const blogsEl = document.getElementById("blogs-list");
    if (blogsEl) {
      blogsEl.innerHTML = blogs.posts
        .map(
          (b) => `
          <article class="blog-card">
            <h3>${escapeHtml(b.title)}</h3>
            ${b.url ? `<a class="blog-link" href="${escapeHtml(b.url)}" target="_blank" rel="noopener">Read article →</a>` : ""}
          </article>`
        )
        .join("");
    }
  }

  setText("contact-phone", cfg.phone);
  const addr = [cfg.address.line1, cfg.address.line2, cfg.address.country].filter(Boolean).join(", ");
  setText("contact-address", addr);

  const emailLink = document.getElementById("contact-email-link");
  if (emailLink) {
    emailLink.href = `mailto:${cfg.email}`;
    emailLink.textContent = cfg.email;
  }

  const linkedin = document.getElementById("social-linkedin");
  if (linkedin && cfg.social.linkedin) {
    linkedin.href = cfg.social.linkedin;
    linkedin.hidden = false;
  }

  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const data = new FormData(form);
      const subject = encodeURIComponent(`Consultation request — ${cfg.companyName}`);
      const body = encodeURIComponent(
        `Name: ${data.get("name")}\nOrganization: ${data.get("organization")}\nService: ${data.get("service")}\n\n${data.get("message")}`
      );
      window.location.href = `mailto:${cfg.email}?subject=${subject}&body=${body}`;
    });
  }

  const menuToggle = document.querySelector(".menu-toggle");
  const navMobile = document.querySelector(".nav-mobile");
  if (menuToggle && navMobile) {
    menuToggle.addEventListener("click", () => {
      const open = navMobile.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", open);
    });
    navMobile.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMobile.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();