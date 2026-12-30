/* ==========================================================================
   RALLY REPLAY (assets/js/rally-replay.js)
   Draws one example rally on tennis-analysis.html, seen from above: the ball
   flies from shot to shot and leaves a mark where it lands.

   Everything is in metres, with the official ITF court sizes (the same as in
   serve-chart.js), so the drawing has the real proportions.

   The rally is an EXAMPLE, not a real match. To show another one, change the
   RALLY list. The words are in assets/js/translations.js ("rally.*").
   ========================================================================== */
(function () {

  const svg = document.getElementById("rally-court");
  const list = document.getElementById("rally-shots");
  if (!svg || !list) return;


  /* ------------------------------------------------------------------------
     1. COURT SIZES (metres)
     x runs across the court from the left doubles sideline (0).
     y runs along the court from the far baseline (0) to the near baseline.
     ------------------------------------------------------------------------ */
  const WIDTH = 10.97;
  const LENGTH = 23.77;
  const NET_Y = LENGTH / 2;             // 11.885
  const MID_X = WIDTH / 2;              // 5.485
  const SINGLES_LEFT = 1.37;
  const SINGLES_RIGHT = WIDTH - 1.37;   // 9.60
  const SERVICE_FAR = NET_Y - 6.40;     // 5.485
  const SERVICE_NEAR = NET_Y + 6.40;    // 18.285
  const NET_POST = 0.914;               // posts stand this far outside the court


  /* ------------------------------------------------------------------------
     2. THE RALLY
     from: where the player hits the ball    lands: where it bounces
     After the bounce the ball flies on to the "from" of the next shot.
     The near player serves from the right of the centre mark, so the serve
     has to land in the diagonal service box: the far box on the left.
     ------------------------------------------------------------------------ */
  const RALLY = [
    { key: "rally.serve",  from: [6.30, 24.00], lands: [1.90, 6.70] },
    { key: "rally.return", from: [0.35, 0.60],  lands: [8.20, 20.60] },
    { key: "rally.deep",   from: [9.53, 24.00], lands: [2.40, 3.00] },
    { key: "rally.short",  from: [1.18, -0.60], lands: [7.20, 17.40] },
    { key: "rally.winner", from: [8.73, 22.00], lands: [9.10, 3.40] },
  ];
  const isNearPlayer = (index) => index % 2 === 0;   // shots 1, 3 and 5

  const SHOT_MS = 900;       // time from racket to bounce
  const BOUNCE_MS = 300;     // time from bounce to the next racket


  /* ------------------------------------------------------------------------
     3. DRAWING
     ------------------------------------------------------------------------ */
  const line = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;

  function drawCourt() {
    svg.setAttribute("viewBox", `-2 -2.2 ${WIDTH + 4} ${LENGTH + 4.4}`);
    svg.innerHTML = `
      <rect class="surround" x="-2" y="-2.2" width="${WIDTH + 4}" height="${LENGTH + 4.4}" rx="0.7"/>
      <rect class="surface" x="0" y="0" width="${WIDTH}" height="${LENGTH}"/>
      <g class="lines">
        <rect x="0" y="0" width="${WIDTH}" height="${LENGTH}"/>
        ${line(SINGLES_LEFT, 0, SINGLES_LEFT, LENGTH)}
        ${line(SINGLES_RIGHT, 0, SINGLES_RIGHT, LENGTH)}
        ${line(SINGLES_LEFT, SERVICE_FAR, SINGLES_RIGHT, SERVICE_FAR)}
        ${line(SINGLES_LEFT, SERVICE_NEAR, SINGLES_RIGHT, SERVICE_NEAR)}
        ${line(MID_X, SERVICE_FAR, MID_X, SERVICE_NEAR)}
        <!-- centre marks on both baselines -->
        ${line(MID_X, 0, MID_X, 0.3)}
        ${line(MID_X, LENGTH - 0.3, MID_X, LENGTH)}
      </g>
      <g class="net">${line(-NET_POST, NET_Y, WIDTH + NET_POST, NET_Y)}</g>
      ${RALLY.map((shot, i) => `
        <g class="shot ${isNearPlayer(i) ? "near" : "far"}">
          <line class="flight" x1="${shot.from[0]}" y1="${shot.from[1]}" x2="${shot.lands[0]}" y2="${shot.lands[1]}"/>
          <g class="mark">
            <circle cx="${shot.lands[0]}" cy="${shot.lands[1]}" r="0.62"/>
            <text x="${shot.lands[0]}" y="${shot.lands[1] + 0.29}">${i + 1}</text>
          </g>
        </g>`).join("")}
      <circle class="ball" r="0.24" visibility="hidden"/>`;
  }

  function drawList() {
    list.innerHTML = RALLY.map((shot, i) =>
      `<li class="${isNearPlayer(i) ? "near" : "far"}">${window.i18n.t(shot.key)}</li>`).join("");
  }

  // Puts the rally at a moment in time (milliseconds since the serve)
  function showMoment(time) {
    const ball = svg.querySelector(".ball");
    const groups = svg.querySelectorAll(".shot");
    const items = list.querySelectorAll("li");
    let ballAt = null;

    RALLY.forEach((shot, i) => {
      const elapsed = time - i * (SHOT_MS + BOUNCE_MS);
      const progress = Math.min(Math.max(elapsed / SHOT_MS, 0), 1);   // 0 = racket, 1 = bounce
      const x = shot.from[0] + (shot.lands[0] - shot.from[0]) * progress;
      const y = shot.from[1] + (shot.lands[1] - shot.from[1]) * progress;

      const flight = groups[i].querySelector(".flight");
      flight.setAttribute("x2", x);
      flight.setAttribute("y2", y);
      groups[i].classList.toggle("started", elapsed > 0);
      groups[i].classList.toggle("landed", progress === 1);
      items[i].classList.toggle("landed", progress === 1);

      if (elapsed > 0 && progress < 1) ballAt = [x, y];

      // From the bounce on to the next player's racket
      const next = RALLY[i + 1];
      const afterBounce = (elapsed - SHOT_MS) / BOUNCE_MS;
      if (next && afterBounce >= 0 && afterBounce <= 1) {
        ballAt = [
          shot.lands[0] + (next.from[0] - shot.lands[0]) * afterBounce,
          shot.lands[1] + (next.from[1] - shot.lands[1]) * afterBounce,
        ];
      }
    });

    ball.setAttribute("visibility", ballAt ? "visible" : "hidden");
    if (ballAt) {
      ball.setAttribute("cx", ballAt[0]);
      ball.setAttribute("cy", ballAt[1]);
    }
  }


  /* ------------------------------------------------------------------------
     4. PLAYING
     Plays once when the court comes into view, and again with "Replay".
     Visitors who ask for less motion see the finished rally straight away.
     ------------------------------------------------------------------------ */
  const TOTAL_MS = RALLY.length * (SHOT_MS + BOUNCE_MS);
  const prefersLessMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const replayButton = document.getElementById("rally-replay");
  let frame = 0;
  let moment = TOTAL_MS;   // the moment on screen, kept for a language switch

  function play() {
    cancelAnimationFrame(frame);
    let start = null;
    function step(now) {
      if (start === null) start = now;
      moment = now - start;
      showMoment(moment);
      if (moment < TOTAL_MS) frame = requestAnimationFrame(step);
    }
    frame = requestAnimationFrame(step);
  }

  drawCourt();
  drawList();
  showMoment(moment);

  window.i18n.onChange(() => {
    drawList();
    showMoment(moment);
  });

  if (prefersLessMotion) {
    replayButton.hidden = true;
  } else {
    replayButton.addEventListener("click", play);
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      play();
    }, { threshold: 0.4 });
    observer.observe(svg);
  }

})();
