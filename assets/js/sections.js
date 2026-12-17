/* ==========================================================================
   PAGE SECTIONS (assets/js/sections.js)
   Small things that make the page feel alive:
     1. Year in the footer
     2. Header turns solid after you scroll
     3. Skill bars        (edit the SKILLS list)
     4. Project cards     (edit the PROJECTS list)
     5. 3D tilt on the project cards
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
     3. SKILL BARS: name and level from 0 to 100 (placeholders for now)
     ------------------------------------------------------------------------ */
  const SKILLS = [
    { name: "Product ownership",       level: 90 },
    { name: "Backlog and priorities",  level: 88 },
    { name: "Scrum",                   level: 92 },
    { name: "DevOps and CI/CD",        level: 80 },
    { name: "Stakeholders",            level: 86 },
    { name: "Data-driven decisions",   level: 90 },
  ];

  document.getElementById("skills").innerHTML = SKILLS.map((skill, index) => `
    <div class="skill">
      <span>${skill.name}</span>
      <div class="skill-track">
        <div class="skill-fill" style="width: ${skill.level}%; animation-delay: ${index * 0.12}s"></div>
      </div>
      <span class="skill-value">${skill.level}</span>
    </div>`).join("");


  /* ------------------------------------------------------------------------
     4. PROJECT CARDS (placeholders for now)
     icon: one of the drawings in ICONS below
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      icon: "chart",
      title: "Data project title",
      text: "One line on the problem, what you built and the impact it had.",
      tools: ["SQL", "Power BI"],
    },
    {
      icon: "ball",
      title: "Tennis analytics side project",
      text: "For example a match tracker or a serve analysis built from your own sessions.",
      tools: ["Python", "Video"],
    },
    {
      icon: "web",
      title: "Digital or web project",
      text: "A site, campaign or tool you shipped, and what you learned.",
      tools: ["AI", "Claude", "Vibe coding"],
    },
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

  document.getElementById("project-cards").innerHTML = PROJECTS.map((project) => `
    <article class="card">
      <div class="card-art">${ICONS[project.icon]}</div>
      <h3>${project.title}</h3>
      <p>${project.text}</p>
      <div class="chips">${project.tools.map((tool) => `<span>${tool}</span>`).join("")}</div>
      <small>Placeholder project</small>
    </article>`).join("");


  /* ------------------------------------------------------------------------
     5. 3D TILT: each card leans towards the mouse
     ------------------------------------------------------------------------ */
  const MAX_TILT_DEGREES = 12;

  if (!prefersLessMotion) {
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

})();
