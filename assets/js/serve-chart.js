/* ==========================================================================
   SERVE CHART (assets/js/serve-chart.js)
   Draws "Where my serves land" on a full tennis court, seen from above.

   Everything is measured in metres, using the official ITF court sizes,
   so the drawing has the real proportions:
     court length 23.77 m, doubles width 10.97 m, singles width 8.23 m,
     service line 6.40 m from the net, net posts 0.914 m outside the court.

   The serve data is SAMPLE data for the draft. To use your own, replace
   makeSampleServes() with a list of { x, y } landing points in metres.
   ========================================================================== */
(function () {

  /* ------------------------------------------------------------------------
     1. COURT SIZES (metres)
     x runs along the court from the left baseline (0) to the right baseline.
     y runs across the court from the top doubles sideline (0) downwards.
     ------------------------------------------------------------------------ */
  const COURT = {
    length: 23.77,
    width: 10.97,
    singlesInset: 1.37,      // gap between the doubles and singles sidelines
    serviceFromNet: 6.40,
    netPostOutside: 0.914,
    centreMark: 0.10,
  };
  const NET_X = COURT.length / 2;                           // 11.885
  const MID_Y = COURT.width / 2;                            // 5.485
  const SINGLES_TOP = COURT.singlesInset;                   // 1.37
  const SINGLES_BOTTOM = COURT.width - COURT.singlesInset;  // 9.60
  const SERVICE_LEFT = NET_X - COURT.serviceFromNet;        // 5.485
  const SERVICE_RIGHT = NET_X + COURT.serviceFromNet;       // 18.285

  // The server stands at the right baseline, just above the centre mark,
  // and serves across the net into the diagonal service box (bottom left).
  const SERVER = { x: COURT.length + 0.5, y: MID_Y - 1.2 };
  const TARGET_BOX = { left: SERVICE_LEFT, right: NET_X, top: MID_Y, bottom: SINGLES_BOTTOM };

  // The target box is split into three lanes across: T, body, wide
  const LANE_WIDTH = (TARGET_BOX.bottom - TARGET_BOX.top) / 3;

  const COLOURS = {
    surround: "#174c48",
    surface: "#1f625c",
    lines: "#f4f1e8",
    ball: "#d7f24a",
    out: "#d9734e",
    label: "#cfdcd5",
  };


  /* ------------------------------------------------------------------------
     2. SAMPLE DATA
     A small random generator with a fixed seed, so the sample looks the
     same on every visit.
     ------------------------------------------------------------------------ */
  function seededRandom(seed) {
    return function () {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
  }

  // Normal-distributed number (bell curve) around 0
  function bellCurve(random) {
    return Math.sqrt(-2 * Math.log(random() || 1e-9)) * Math.cos(2 * Math.PI * random());
  }

  // aim: how often the server goes for each lane; spread: how accurate in metres
  function makeSampleServes(count, aim, spread, seed) {
    const random = seededRandom(seed);
    const laneCentres = { t: TARGET_BOX.top + 0.5, body: MID_Y + 2.05, wide: SINGLES_BOTTOM - 0.5 };

    return Array.from({ length: count }, () => {
      const roll = random();
      const lane = roll < aim.t ? "t" : roll < aim.t + aim.wide ? "wide" : "body";
      return {
        x: SERVICE_LEFT + 1.2 + bellCurve(random) * spread.depth,   // around 1.2 m inside the service line
        y: laneCentres[lane] + bellCurve(random) * spread.side,
      };
    });
  }

  const SERVES = {
    first:  makeSampleServes(48, { t: 0.4, wide: 0.4 }, { depth: 1.0, side: 0.55 }, 11),
    second: makeSampleServes(48, { t: 0.15, wide: 0.15 }, { depth: 1.1, side: 0.7 }, 29),
  };


  /* ------------------------------------------------------------------------
     3. SORTING A SERVE: in or out, and which lane
     ------------------------------------------------------------------------ */
  function isIn(serve) {
    return serve.x >= TARGET_BOX.left && serve.x <= TARGET_BOX.right &&
           serve.y >= TARGET_BOX.top && serve.y <= TARGET_BOX.bottom;
  }

  function laneOf(serve) {
    if (serve.y < TARGET_BOX.top + LANE_WIDTH) return "t";
    if (serve.y > TARGET_BOX.bottom - LANE_WIDTH) return "wide";
    return "body";
  }


  /* ------------------------------------------------------------------------
     4. DRAWING HELPERS (return SVG text)
     ------------------------------------------------------------------------ */
  const line = (x1, y1, x2, y2, extra = "") =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${extra}/>`;

  // extra: an optional class, e.g. "minor" for labels hidden on phones
  const label = (x, y, text, anchor = "middle", extra = "") =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" class="${extra}">${text}</text>`;

  function drawCourtLines() {
    const { length, width } = COURT;
    return `
      <g stroke="${COLOURS.lines}" stroke-width="0.08" fill="none">
        <!-- outer doubles court -->
        <rect x="0" y="0" width="${length}" height="${width}"/>
        <!-- singles sidelines -->
        ${line(0, SINGLES_TOP, length, SINGLES_TOP)}
        ${line(0, SINGLES_BOTTOM, length, SINGLES_BOTTOM)}
        <!-- service lines -->
        ${line(SERVICE_LEFT, SINGLES_TOP, SERVICE_LEFT, SINGLES_BOTTOM)}
        ${line(SERVICE_RIGHT, SINGLES_TOP, SERVICE_RIGHT, SINGLES_BOTTOM)}
        <!-- centre service line -->
        ${line(SERVICE_LEFT, MID_Y, SERVICE_RIGHT, MID_Y)}
        <!-- centre marks on both baselines -->
        ${line(0, MID_Y, COURT.centreMark * 3, MID_Y)}
        ${line(length - COURT.centreMark * 3, MID_Y, length, MID_Y)}
      </g>
      <!-- net, running past the court to the posts -->
      ${line(NET_X, -COURT.netPostOutside, NET_X, width + COURT.netPostOutside, `stroke="#ffffff" stroke-width="0.16"`)}
      <circle cx="${NET_X}" cy="${-COURT.netPostOutside}" r="0.16" fill="#ffffff"/>
      <circle cx="${NET_X}" cy="${width + COURT.netPostOutside}" r="0.16" fill="#ffffff"/>`;
  }

  function drawTargetLanes() {
    const { left, right, top } = TARGET_BOX;
    return `
      <rect x="${left}" y="${top}" width="${right - left}" height="${LANE_WIDTH * 3}" fill="#ffffff" opacity="0.05"/>
      <g stroke="${COLOURS.lines}" stroke-width="0.04" stroke-dasharray="0.2 0.2" opacity="0.5">
        ${line(left, top + LANE_WIDTH, right, top + LANE_WIDTH)}
        ${line(left, top + LANE_WIDTH * 2, right, top + LANE_WIDTH * 2)}
      </g>
      <g class="lane-labels">
        ${label(right - 0.3, top + LANE_WIDTH * 0.5 + 0.22, i18n.t("court.t"), "end")}
        ${label(right - 0.3, top + LANE_WIDTH * 1.5 + 0.22, i18n.t("court.body"), "end")}
        ${label(right - 0.3, top + LANE_WIDTH * 2.5 + 0.22, i18n.t("court.wide"), "end")}
      </g>`;
  }

  function drawServes(serves) {
    // faint flight paths first, then the landing marks on top
    const paths = serves.map((s) =>
      line(SERVER.x, SERVER.y, s.x.toFixed(2), s.y.toFixed(2), `stroke="#ffffff" stroke-width="0.03" opacity="0.12"`)
    ).join("");

    const marks = serves.map((s, i) => {
      const colour = isIn(s) ? COLOURS.ball : COLOURS.out;
      const delay = (i * 0.015).toFixed(3);
      return `<circle cx="${s.x.toFixed(2)}" cy="${s.y.toFixed(2)}" r="0.2" fill="${colour}">
                <animate attributeName="r" from="0" to="0.2" dur="0.4s" begin="${delay}s" fill="freeze"/>
              </circle>`;
    }).join("");

    return paths + marks;
  }

  function drawServer() {
    return `
      <circle cx="${SERVER.x}" cy="${SERVER.y}" r="0.35" fill="none" stroke="${COLOURS.ball}" stroke-width="0.08"/>
      <circle cx="${SERVER.x}" cy="${SERVER.y}" r="0.12" fill="${COLOURS.ball}"/>`;
  }


  /* ------------------------------------------------------------------------
     5. DRAW THE CHART AND THE NUMBERS UNDER IT
     ------------------------------------------------------------------------ */
  const svg = document.getElementById("serve-chart");
  if (!svg) return;

  let shown = "first";   // which serve is on screen

  function render(which) {
    shown = which;
    const serves = SERVES[which];

    svg.setAttribute("viewBox", "-3 -2.2 29.8 15.4");
    svg.innerHTML = `
      <rect x="-3" y="-2.2" width="29.8" height="15.4" rx="0.6" fill="${COLOURS.surround}"/>
      <rect x="0" y="0" width="${COURT.length}" height="${COURT.width}" fill="${COLOURS.surface}"/>
      ${drawTargetLanes()}
      ${drawCourtLines()}
      ${drawServes(serves)}
      ${drawServer()}
      <g class="court-labels">
        ${label(NET_X, -0.95, i18n.t("court.net"))}
        ${label(SERVER.x - 0.6, SERVER.y - 0.9, i18n.t("court.server"), "end")}
        ${label(SERVICE_LEFT, COURT.width + 1.2, i18n.t("court.serviceLine"), "middle", "minor")}
        ${label(0, COURT.width + 1.2, i18n.t("court.baseline"), "start", "minor")}
      </g>`;

    // Numbers: share of serves in, and where the good ones went
    const inServes = serves.filter(isIn);
    const percent = (part, whole) => (whole ? Math.round((part / whole) * 100) : 0) + "%";
    const countLane = (lane) => inServes.filter((s) => laneOf(s) === lane).length;

    document.getElementById("stat-in").textContent   = percent(inServes.length, serves.length);
    document.getElementById("stat-wide").textContent = percent(countLane("wide"), inServes.length);
    document.getElementById("stat-body").textContent = percent(countLane("body"), inServes.length);
    document.getElementById("stat-t").textContent    = percent(countLane("t"), inServes.length);
  }

  // First serve / second serve switch
  const buttons = document.querySelectorAll("[data-serve]");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      render(button.dataset.serve);
    });
  });

  render("first");
  i18n.onChange(() => render(shown));   // court labels follow the language

})();
