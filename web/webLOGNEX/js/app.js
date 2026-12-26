import { SITE_CONFIG, AREAS, FLOW_MODES, PROCESS_STEPS, PROJECTS } from "./config.js";

function applySiteMeta() {
  document.querySelectorAll("[data-brand-name]").forEach((el) => { el.textContent = SITE_CONFIG.brandName; });
  document.querySelectorAll("[data-contact-email]").forEach((el) => { el.textContent = SITE_CONFIG.email; });
  document.querySelectorAll("[data-contact-location]").forEach((el) => { el.textContent = SITE_CONFIG.location; });

  const emailLink = document.getElementById("email-link");
  if (emailLink) emailLink.href = `mailto:${SITE_CONFIG.email}`;

  const waLink = document.getElementById("whatsapp-link");
  if (waLink) {
    waLink.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(SITE_CONFIG.whatsappDefaultMessage)}`;
  }
}

function renderAreas() {
  const grid = document.getElementById("areas-grid");
  const select = document.getElementById("servicio");
  if (!grid) return;

  grid.innerHTML = AREAS.map((area) => `
    <article class="area-cell reveal">
      <span class="mono area-code">${area.code}.</span>
      <h3>${area.title}</h3>
      <p class="area-summary">${area.summary}</p>
      <dl class="area-meta">
        <div>
          <dt>Problema que resuelve</dt>
          <dd>${area.problem}</dd>
        </div>
        <div>
          <dt>Beneficio para el negocio</dt>
          <dd>${area.benefit}</dd>
        </div>
      </dl>
    </article>
  `).join("");

  if (select) {
    select.innerHTML = AREAS.map((area) => `<option value="${area.title}">${area.code}. ${area.title}</option>`).join("");
  }
}

function renderProcess() {
  const track = document.getElementById("method-track");
  if (!track) return;

  track.innerHTML = PROCESS_STEPS.map((step) => `
    <li class="method-step reveal">
      <h3>${step.title}</h3>
      <p>${step.description}</p>
    </li>
  `).join("");
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  grid.innerHTML = PROJECTS.map((project) => {
    const media = project.image
      ? `<img src="${project.image}" alt="${project.title}" loading="lazy">`
      : `<span class="mono">${project.placeholder}</span>`;
    const tags = project.tags.map((t) => `<span class="tag">${t}</span>`).join("");

    return `
      <article class="project-item reveal">
        <div class="project-frame">${media}</div>
        <div class="project-body">
          <h3>${project.title}</h3>
          <p>${project.summary}</p>
          <div class="project-tags">${tags}</div>
        </div>
      </article>
    `;
  }).join("");
}

function initPipeline() {
  const chips = document.querySelectorAll(".chip[data-flow]");
  const stageEl = document.getElementById("pipeline-stage");
  const descEl = document.getElementById("pipeline-desc");
  const nodes = document.querySelectorAll(".pipeline-svg .node");
  if (!chips.length || !stageEl || !descEl) return;

  const setMode = (key) => {
    const mode = FLOW_MODES[key] || FLOW_MODES.ops;
    stageEl.textContent = mode.stage;
    descEl.textContent = mode.description;
    nodes.forEach((n) => n.classList.toggle("is-focus", mode.focus.includes(n.dataset.node)));
    chips.forEach((c) => c.classList.toggle("is-active", c.dataset.flow === key));
  };

  chips.forEach((chip) => chip.addEventListener("click", () => setMode(chip.dataset.flow)));
  setMode("ops");
}

function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("nav-menu");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }));
}

function initForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (!form || !status) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const nombre = String(data.get("nombre") || "").trim();
    const correo = String(data.get("correo") || "").trim();
    const servicio = String(data.get("servicio") || "").trim();
    const mensaje = String(data.get("mensaje") || "").trim();

    if (!nombre || !correo || !mensaje) {
      status.textContent = "Completa nombre, correo y descripción del proceso.";
      return;
    }

    const subject = encodeURIComponent(`LOGNEX — ${servicio} (${nombre})`);
    const body = encodeURIComponent(`Nombre/Empresa: ${nombre}\nCorreo: ${correo}\nÁrea: ${servicio}\n\n${mensaje}`);
    status.textContent = "Borrador listo para tu cliente de correo.";
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
  });
}

function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const obs = new IntersectionObserver(
    (entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    }),
    { threshold: 0.08 }
  );
  els.forEach((el) => obs.observe(el));
}

applySiteMeta();
renderAreas();
renderProcess();
renderProjects();
initPipeline();
initNav();
initForm();
initReveal();
