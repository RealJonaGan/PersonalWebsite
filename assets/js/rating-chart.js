/* ==========================================================================
   KNLTB RATING CHART (assets/js/rating-chart.js)
   Bar chart of Jonathan's official KNLTB rating, singles and doubles,
   per season. The numbers live in an Excel file, data/knltb-ratings.xlsx,
   so they can be updated in Excel without touching code.

   KNLTB ratings run from 9 (beginner) to 1 (top player): LOWER IS BETTER.
   So bars grow from a weak rating (BASELINE) towards a strong one:
   a bigger bar means a better player.

   How to add a new season: open data/knltb-ratings.xlsx in Excel, add a
   row at the bottom of the "Ratings" sheet, save, and upload the file to
   GitHub. The site picks it up on reload.
   ========================================================================== */
(function () {

  /* ------------------------------------------------------------------------
     1. DATA
     ------------------------------------------------------------------------ */

  // The Excel file, and the small library (SheetJS) that reads it in the browser
  const EXCEL_FILE = "data/knltb-ratings.xlsx";
  const SHEET_NAME = "Ratings";
  const EXCEL_READER = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.mini.min.js";

  // Shown only if the Excel file can't be read (offline, or in a preview)
  const FALLBACK_SEASONS = [
    { label: "Start",   sublabel: "autumn 2023",   singles: 7.9503, doubles: 7.7319, matches: null },
    { label: "2023–24", sublabel: "end of season", singles: 7.2127, doubles: 7.9454, matches: 37 },
    { label: "2024–25", sublabel: "end of season", singles: 7.2391, doubles: 7.0664, matches: 46 },
    { label: "2025–26", sublabel: "now",           singles: 6.2126, doubles: 6.5470, matches: 51 },
  ];

  let SEASONS = FALLBACK_SEASONS;

  let BASELINE = 8.5;   // bottom of the chart (a weaker rating)
  let BEST = 6.0;       // top of the chart (a stronger rating)

  // Widens the scale if a rating falls outside 6.0–8.5, in steps of 0.5
  function fitScale() {
    const ratings = SEASONS.flatMap((season) => [season.singles, season.doubles]);
    BEST = Math.min(6.0, Math.floor(Math.min(...ratings) * 2) / 2);
    BASELINE = Math.max(8.5, Math.ceil(Math.max(...ratings) * 2) / 2);
  }

  const COLOURS = { singles: "#d7f24a", doubles: "#e8dcc4" };

  // Loads the Excel reader only when the chart needs it
  function loadExcelReader() {
    if (window.XLSX) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = EXCEL_READER;
      script.onload = resolve;
      script.onerror = () => reject(new Error("Could not load the Excel reader"));
      document.head.appendChild(script);
    });
  }

  // Reads the "Ratings" sheet. Columns: Season, Note, Singles, Doubles, Matches
  async function loadSeasons() {
    await loadExcelReader();
    const response = await fetch(EXCEL_FILE, { cache: "no-cache" });
    if (!response.ok) throw new Error("Excel file answered " + response.status);

    const workbook = window.XLSX.read(await response.arrayBuffer(), { type: "array" });
    const sheet = workbook.Sheets[SHEET_NAME];
    if (!sheet) throw new Error(`No sheet called "${SHEET_NAME}"`);

    const toNumber = (value) => Number(String(value).replace(",", "."));   // accepts 6,2126 too
    const seasons = window.XLSX.utils.sheet_to_json(sheet)
      .filter((row) => row.Season !== undefined && row.Singles !== undefined && row.Doubles !== undefined)
      .map((row) => ({
        label: String(row.Season),
        sublabel: row.Note === undefined ? "" : String(row.Note),
        singles: toNumber(row.Singles),
        doubles: toNumber(row.Doubles),
        matches: row.Matches === undefined || row.Matches === "" ? null : toNumber(row.Matches),
      }))
      .filter((season) => Number.isFinite(season.singles) && Number.isFinite(season.doubles));

    if (seasons.length === 0) throw new Error("The Ratings sheet has no complete rows");
    return seasons;
  }

  // The Excel "Note" column in the current language (see "rating.notes")
  function noteText(note) {
    const notes = i18n.t("rating.notes");
    return (notes && notes[note]) || note;
  }

  // Fills the headline and the four figures above the chart
  function updateFigures() {
    const first = SEASONS[0];
    const last = SEASONS[SEASONS.length - 1];
    const gain = first.singles - last.singles;
    const matches = SEASONS.reduce((sum, season) => sum + (season.matches || 0), 0);
    const setText = (id, text) => {
      const element = document.getElementById(id);
      if (element) element.textContent = text;
    };

    const numberWords = i18n.t("rating.numberWords");
    const seasonCount = numberWords[SEASONS.length - 1] || String(SEASONS.length - 1);
    setText("rating-title", i18n.t("rating.title", {
      count: seasonCount,
      from: first.singles.toFixed(2),
      to: last.singles.toFixed(2),
    }));
    setText("rating-singles", last.singles.toFixed(4));
    setText("rating-doubles", last.doubles.toFixed(4));
    setText("rating-gain", Math.abs(gain).toFixed(2));
    setText("rating-gain-label", i18n.t(gain >= 0 ? "rating.gainBetter" : "rating.gainWorse", {
      since: noteText(first.sublabel || first.label),
    }));
    setText("rating-matches", String(matches));
  }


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
    return season.matches ? i18n.t("rating.matches", { count: season.matches }) : noteText(season.sublabel);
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
  updateFigures();
  draw();   // first draw with the fallback numbers, so the chart is never empty

  // New language: new headline, labels and "matches" texts
  i18n.onChange(() => {
    updateFigures();
    lastWidth = 0;
    draw();
  });

  loadSeasons()
    .then((seasons) => {
      SEASONS = seasons;
      fitScale();
      updateFigures();
      lastWidth = 0;   // force a redraw with the Excel numbers
      draw();
    })
    .catch((error) => {
      console.warn("Using built-in ratings:", error.message);
    });

})();
