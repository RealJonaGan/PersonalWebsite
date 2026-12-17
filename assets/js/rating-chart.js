/* ==========================================================================
   KNLTB RATING CHART (assets/js/rating-chart.js)
   Bar chart of Jonathan's official KNLTB rating, singles and doubles,
   at the start of 2023-24 and at the end of each of the three seasons since.

   KNLTB ratings run from 9 (beginner) to 1 (top player): LOWER IS BETTER.
   So the bars grow upwards from a weak rating (BASELINE) towards a strong
   one: a taller bar means a better player.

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
     ------------------------------------------------------------------------ */
  const svg = document.getElementById("rating-chart");
  if (!svg) return;

  function draw() {
    const width = svg.clientWidth;
    const height = svg.clientHeight;
    if (!width) return;

    const margin = { top: 24, right: 8, bottom: 56, left: 40 };
    const plotWidth = width - margin.left - margin.right;
    const plotHeight = height - margin.top - margin.bottom;
    const floor = margin.top + plotHeight;

    // rating -> vertical position (better rating = higher up)
    const yOf = (rating) => margin.top + ((rating - BEST) / (BASELINE - BEST)) * plotHeight;

    // gridlines every 0.5 rating point
    let grid = "";
    for (let rating = BEST; rating <= BASELINE + 0.001; rating += 0.5) {
      const y = yOf(rating);
      grid += `
        <line x1="${margin.left}" y1="${y}" x2="${width - margin.right}" y2="${y}" stroke="#ffffff" stroke-opacity="0.08"/>
        <text x="${margin.left - 8}" y="${y + 4}" text-anchor="end">${rating.toFixed(1)}</text>`;
    }

    // one group of two bars (singles, doubles) per season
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
      const singlesX = centre - barWidth - gap / 2;
      const doublesX = centre + gap / 2;
      const matches = season.matches ? `${season.matches} matches` : season.sublabel;
      return `
        ${bar(singlesX, season.singles, COLOURS.singles, index * 0.15)}
        ${bar(doublesX, season.doubles, COLOURS.doubles, index * 0.15 + 0.08)}
        <text class="year" x="${centre}" y="${height - 28}" text-anchor="middle">${season.label}</text>
        <text class="matches" x="${centre}" y="${height - 8}" text-anchor="middle">${matches}</text>`;
    }).join("");

    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.innerHTML = grid + groups;
  }

  const resizeWatcher = new ResizeObserver(draw);
  resizeWatcher.observe(svg);
  draw();

})();
