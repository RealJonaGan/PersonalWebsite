/* ==========================================================================
   PAGE SECTIONS (assets/js/sections.js)
   Small things that make the page feel alive:
     1. Year in the footer
     2. Header turns solid after you scroll
     3. Skill bars        (edit the SKILLS list)
     4. Project cards     (edit the PROJECTS list)
     5. 3D tilt on the project cards
   The words (skill names, card titles and texts) are in
   assets/js/translations.js; this file only holds levels, icons and tools.
   ========================================================================== */
(function () {

  const prefersLessMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


  /* ------------------------------------------------------------------------
     1. YEAR IN THE FOOTER
     ------------------------------------------------------------------------ */
  document.getElementById("year").textContent = new Date().getFullYear();


  /* ------------------------------------------------------------------------
     2. HEADER BACKGROUND
     ------------------------------------------------------------------------ */
  const header = document.querySelector(".site-header");
  window.addEventListener("scroll", () => {
    header.classList.toggle("solid", window.scrollY > 40);
  }, { passive: true });


  /* ------------------------------------------------------------------------
     3. SKILL BARS: level from 0 to 100 (placeholders for now)
     key: the skill name in assets/js/translations.js
     ------------------------------------------------------------------------ */
  const SKILLS = [
    { key: "skill.ownership",     level: 90 },
    { key: "skill.backlog",       level: 88 },
    { key: "skill.scrum",         level: 92 },
    { key: "skill.devops",        level: 80 },
    { key: "skill.stakeholders",  level: 86 },
    { key: "skill.data",          level: 90 },
  ];

  function renderSkills() {
    document.getElementById("skills").innerHTML = SKILLS.map((skill, index) => `
    <div class="skill">
      <span>${i18n.t(skill.key)}</span>
      <div class="skill-track">
        <div class="skill-fill" style="width: ${skill.level}%; animation-delay: ${index * 0.12}s"></div>
      </div>
      <span class="skill-value">${skill.level}</span>
    </div>`).join("");
  }


  /* ------------------------------------------------------------------------
     4. PROJECT CARDS
     key:  the card's title and text in assets/js/translations.js
           (project.<key>.title and project.<key>.text)
     icon: one of the drawings in ICONS below
     tools: the chips under the card (the same in every language)
     link:  the page the card opens (its text is project.<key>.link).
            A card without a link is still a placeholder and says so.
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    { key: "data",    icon: "chart", tools: ["SQL", "Power BI","Database","GDPR"] },
    { key: "tennis",  icon: "ball",  tools: ["Tennis","Python", "Video","ComputerVision"], link: "tennis-analysis.html" },
    { key: "digital", icon: "web",   tools: ["AI", "HTML","Javascript","Git"] },
  ];

  const ICONS = {
    chart: `
      <svg viewBox="0 0 120 80" aria-hidden="true">
        <g fill="#d7f24a">
          <rect x="8"  y="46" width="14" height="28" rx="3"/>
          <rect x="30" y="30" width="14" height="44" rx="3"/>
          <rect x="52" y="38" width="14" height="36" rx="3"/>
          <rect x="74" y="14" width="14" height="60" rx="3"/>
        </g>
        <path d="M6 40 30 24l22 10 26-26 30 10" stroke="#e8dcc4" stroke-width="3" fill="none" stroke-linecap="round"/>
      </svg>`,
    ball: `
      <svg viewBox="0 0 120 80" aria-hidden="true">
        <path d="M8 70Q50-10 104 52" stroke="#e8dcc4" stroke-width="2" stroke-dasharray="3 6" fill="none"/>
        <circle cx="96" cy="44" r="18" fill="#d7f24a"/>
        <path d="M82 32c8 6 8 18 0 24M110 32c-8 6-8 18 0 24" stroke="#fff" stroke-width="3" fill="none"/>
      </svg>`,
    web: `
      <svg viewBox="0 0 120 80" aria-hidden="true">
        <rect x="10" y="8" width="100" height="64" rx="8" fill="none" stroke="#e8dcc4" stroke-width="3"/>
        <line x1="10" y1="22" x2="110" y2="22" stroke="#e8dcc4" stroke-width="3"/>
        <circle cx="40" cy="48" r="14" fill="#d7f24a"/>
        <rect x="62" y="36" width="36" height="6" rx="3" fill="#e8dcc4"/>
        <rect x="62" y="50" width="26" height="6" rx="3" fill="#e8dcc4"/>
      </svg>`,
  };

  function renderProjects() {
    document.getElementById("project-cards").innerHTML = PROJECTS.map((project) => `
    <article class="card">
      <div class="card-art">${ICONS[project.icon]}</div>
      <h3>${i18n.t(`project.${project.key}.title`)}</h3>
      <p>${i18n.t(`project.${project.key}.text`)}</p>
      <div class="chips">${project.tools.map((tool) => `<span>${tool}</span>`).join("")}</div>
      ${project.link
        ? `<a class="card-link" href="${project.link}">${i18n.t(`project.${project.key}.link`)}</a>`
        : `<small>${i18n.t("work.placeholder")}</small>`}
    </article>`).join("");
    addTilt();
  }


  /* ------------------------------------------------------------------------
     5. 3D TILT: each card leans towards the mouse
     ------------------------------------------------------------------------ */
  const MAX_TILT_DEGREES = 12;

  function addTilt() {
    if (prefersLessMotion) return;
    document.querySelectorAll(".card").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const box = card.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;   // -0.5 (left) to 0.5 (right)
        const y = (event.clientY - box.top) / box.height - 0.5;   // -0.5 (top) to 0.5 (bottom)
        card.style.transform = `rotateY(${x * MAX_TILT_DEGREES}deg) rotateX(${-y * MAX_TILT_DEGREES}deg)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }


  /* ------------------------------------------------------------------------
     6. DRAW, AND DRAW AGAIN WHEN THE LANGUAGE CHANGES
     ------------------------------------------------------------------------ */
  // Only the home page has skill bars and project cards
  if (!document.getElementById("skills")) return;

  renderSkills();
  renderProjects();
  i18n.onChange(() => {
    renderSkills();
    renderProjects();
  });

})();
