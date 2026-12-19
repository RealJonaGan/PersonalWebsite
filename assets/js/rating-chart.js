/* ==========================================================================
   KNLTB RATING CHART (assets/js/rating-chart.js)
   Bar chart of Jonathan's official KNLTB rating, singles and doubles,
   at the start of 2023-24 and at the end of each of the three seasons since.

   KNLTB ratings run from 9 (beginner) to 1 (top player): LOWER IS BETTER.
   So bars grow from a weak rating (BASELINE) towards a strong one:
   a bigger bar means a better player.

   Source: profiel.knltb.nl > Wedstrijdgeschiedenis, read December 2026.
   To update after a new season, add a line to SEASONS.
   ========================================================================== */
(function () {

  /* ------------------------------------------------------------------------
     1. DATA
     singles / doubles: rating at that moment
     matches: rated matches played in that season (singles + doubles)
     ------------------------------------------------------------------------ */
  const SEASONS = [
    { label: "Start",   sublabel: "autumn 2023", singles: 7.9503, doubles: 7.7319, matches: null },
    { label: "2023–24", sublabel: "end of season", singles: 7.2127, doubles: 7.9454, matches: 27 + 10 },
    { label: "2024–25", sublabel: "end of season", singles: 7.2391, doubles: 7.0664, matches: 27 + 19 },
    { label: "2025–26", sublabel: "now",           singles: 6.2126, doubles: 6.5470, matches: 40 + 11 },
  ];

  const BASELINE = 8.5;   // bottom of the chart (a weaker rating)
  const BEST = 6.0;       // top of the chart (a stronger rating)

  const COLOURS = { singles: "#d7f24a", doubles: "#e8dcc4" };


  /* ------------------------------------------------------------------------
     2. DRAWING
     Redrawn at the real width of the page so text stays readable everywhere.
     Wide screens get upright bars; phones get sideways bars, so every
     label has room and nothing overlaps.
     ------------------------------------------------------------------------ */
  const svg = document.getElementById("rating-chart");
  if (!svg) return;

  const PHONE_WIDTH = 560;   // below this chart width, bars go sideways

  // Turns a rating into "how far along the bar goes", 0 (BASELINE) to 1 (BEST)
  const strength = (rating) => (BASELINE - rating) / (BASELINE - BEST);

  // Upright bars: one group of two bars per season
  function drawUpright(width) {
    const height = 320;
    const margin = { top: 24, right: 8, bottom: 56, left: 40 };
    const plotWidth = width - margin.left - margin.right;
    const plotHeight = height - margin.top - margin.bottom;
    const floor = margin.top + plotHeight;
    const yOf = (rating) => floor - strength(rating) * plotHeight;

    let grid = "";
    for (let rating = BEST; rating <= BASELINE + 0.001; rating += 0.5) {
      const y = yOf(rating);
      grid += `
        <line x1="${margin.left}" y1="${y}" x2="${width - margin.right}" y2="${y}" stroke="#ffffff" stroke-opacity="0.08"/>
        <text x="${margin.left - 8}" y="${y + 4}" text-anchor="end">${rating.toFixed(1)}</text>`;
    }

    const slot = plotWidth / SEASONS.length;
    const barWidth = Math.min(44, slot * 0.3);
    const gap = 6;

    const bar = (x, rating, colour, delay) => {
      const top = yOf(rating);
      return `
        <rect x="${x}" y="${top}" width="${barWidth}" height="${floor - top}" rx="6" fill="${colour}">
          <animate attributeName="y" from="${floor}" to="${top}" dur="0.8s" begin="${delay}s" fill="freeze"/>
          <animate attributeName="height" from="0" to="${floor - top}" dur="0.8s" begin="${delay}s" fill="freeze"/>
        </rect>
        <text class="value" x="${x + barWidth / 2}" y="${top - 7}" text-anchor="middle">${rating.toFixed(2)}</text>`;
    };

    const groups = SEASONS.map((season, index) => {
      const centre = margin.left + slot * (index + 0.5);
      return `
        ${bar(centre - barWidth - gap / 2, season.singles, COLOURS.singles, index * 0.15)}
        ${bar(centre + gap / 2, season.doubles, COLOURS.doubles, index * 0.15 + 0.08)}
        <text class="year" x="${centre}" y="${height - 28}" text-anchor="middle">${season.label}</text>
        <text class="matches" x="${centre}" y="${height - 8}" text-anchor="middle">${matchesText(season)}</text>`;
    }).join("");

    return { height, content: grid + groups };
  }

  // Sideways bars for phones: one row per season, label on top, two bars below
  function drawSideways(width) {
    const labelHeight = 24;
    const barHeight = 18;
    const barGap = 6;
    const rowGap = 22;
    const valueRoom = 44;   // space right of the longest bar for its number
    const rowHeight = labelHeight + barHeight * 2 + barGap + rowGap;
    const height = SEASONS.length * rowHeight;
    const maxLength = width - valueRoom;

    const bar = (y, rating, colour, delay) => {
      const length = Math.max(4, strength(rating) * maxLength);
      return `
        <rect x="0" y="${y}" width="${length}" height="${barHeight}" rx="5" fill="${colour}">
          <animate attributeName="width" from="0" to="${length}" dur="0.8s" begin="${delay}s" fill="freeze"/>
        </rect>
        <text class="value" x="${length + 8}" y="${y + barHeight - 4}">${rating.toFixed(2)}</text>`;
    };

    const rows = SEASONS.map((season, index) => {
      const top = index * rowHeight;
      return `
        <text class="year" x="0" y="${top + 16}">${season.label}</text>
        <text class="matches" x="${width}" y="${top + 16}" text-anchor="end">${matchesText(season)}</text>
        ${bar(top + labelHeight, season.singles, COLOURS.singles, index * 0.12)}
        ${bar(top + labelHeight + barHeight + barGap, season.doubles, COLOURS.doubles, index * 0.12 + 0.06)}`;
    }).join("");

    return { height, content: rows };
  }

  function matchesText(season) {
    return season.matches ? `${season.matches} matches` : season.sublabel;
  }

  let lastWidth = 0;

  function draw() {
    const width = Math.round(svg.getBoundingClientRect().width);
    if (!width || width === lastWidth) return;   // only redraw when the width really changed
    lastWidth = width;

    const chart = width < PHONE_WIDTH ? drawSideways(width) : drawUpright(width);
    svg.style.height = chart.height + "px";
    svg.setAttribute("viewBox", `0 0 ${width} ${chart.height}`);
    svg.innerHTML = chart.content;
  }

  const resizeWatcher = new ResizeObserver(draw);
  resizeWatcher.observe(svg);
  draw();

})();
