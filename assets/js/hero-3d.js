/* ==========================================================================
   3D HERO (assets/js/hero-3d.js)
   The opening scene, built with three.js (loaded in index.html):
     - a big tennis ball with a real seam, slowly spinning and floating
     - two dotted "data rings" orbiting the ball
     - a tennis court drawn in lines over a grid of dots
     - a small ball flying along a rally arc over the net
     - bars at the back of the court that rise and fall like a live chart
   The camera follows the mouse a little, for depth.
   Visitors who ask for less motion get one still picture.
   ========================================================================== */
(function () {

  const canvas = document.getElementById("hero-canvas");
  if (!canvas || !window.THREE) return;   // no 3D: the page still works, just without the scene

  const T = window.THREE;
  const prefersLessMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isWide = () => window.innerWidth > 860;   // same breakpoint as the hero CSS

  const COLOURS = {
    background: 0x0c3634,   // pine, for the fog
    ball: 0xd7f24a,
    seam: 0xf4f4ec,
    sand: 0xe8dcc4,
    dots: 0x5f8f86,
    bars: 0x1f6b64,
  };


  /* ------------------------------------------------------------------------
     1. RENDERER, SCENE, CAMERA AND LIGHTS
     ------------------------------------------------------------------------ */
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new T.Scene();
  scene.fog = new T.Fog(COLOURS.background, 9, 26);   // far things fade into the background

  const camera = new T.PerspectiveCamera(38, 1, 0.1, 100);

  scene.add(new T.AmbientLight(0xbfd6cc, 0.55));
  const sunLight = new T.DirectionalLight(0xfff6e0, 1.25);    // warm light from top left
  sunLight.position.set(-4, 6, 5);
  scene.add(sunLight);
  const rimLight = new T.DirectionalLight(COLOURS.ball, 0.6); // yellow glow from behind
  rimLight.position.set(5, -1, -4);
  scene.add(rimLight);


  /* ------------------------------------------------------------------------
     2. THE TENNIS BALL
     ------------------------------------------------------------------------ */
  // Felt texture: yellow with tiny light and dark specks, drawn on a canvas
  function makeFeltTexture() {
    const size = 256;
    const felt = document.createElement("canvas");
    felt.width = felt.height = size;
    const paint = felt.getContext("2d");
    paint.fillStyle = "#cfe83f";
    paint.fillRect(0, 0, size, size);
    for (let i = 0; i < 9000; i++) {
      const light = Math.random() < 0.5;
      paint.fillStyle = light ? `rgba(255,255,200,${Math.random() * 0.18})` : `rgba(120,150,20,${Math.random() * 0.18})`;
      paint.fillRect(Math.random() * size, Math.random() * size, 1.5, 1.5);
    }
    return new T.CanvasTexture(felt);
  }

  // The seam of a tennis ball follows a known curve on the sphere:
  // (a·cos t + b·cos 3t,  a·sin t − b·sin 3t,  2·√(ab)·sin 2t)  with a + b = 1
  class SeamCurve extends T.Curve {
    getPoint(progress) {
      const a = 0.7, b = 0.3, c = 2 * Math.sqrt(a * b);
      const t = progress * Math.PI * 2;
      return new T.Vector3(
        a * Math.cos(t) + b * Math.cos(3 * t),
        a * Math.sin(t) - b * Math.sin(3 * t),
        c * Math.sin(2 * t)
      );
    }
  }

  const ballGroup = new T.Group();   // ball + rings move together
  scene.add(ballGroup);

  const ball = new T.Mesh(
    new T.SphereGeometry(1, 64, 64),
    new T.MeshStandardMaterial({ map: makeFeltTexture(), roughness: 0.95, metalness: 0 })
  );
  ball.add(new T.Mesh(
    new T.TubeGeometry(new SeamCurve(), 300, 0.018, 8, true),
    new T.MeshStandardMaterial({ color: COLOURS.seam, roughness: 0.7 })
  ));
  ballGroup.add(ball);


  /* ------------------------------------------------------------------------
     3. DATA RINGS around the ball
     ------------------------------------------------------------------------ */
  function makeDottedRing(radius, colour, dotSize, opacity) {
    const points = [];
    for (let i = 0; i < 90; i++) {
      const angle = (i / 90) * Math.PI * 2;
      points.push(Math.cos(angle) * radius, Math.sin(angle) * 0.06, Math.sin(angle) * radius);
    }
    const geometry = new T.BufferGeometry();
    geometry.setAttribute("position", new T.Float32BufferAttribute(points, 3));
    return new T.Points(geometry, new T.PointsMaterial({ color: colour, size: dotSize, transparent: true, opacity }));
  }

  const innerRing = makeDottedRing(1.65, COLOURS.sand, 0.045, 0.8);
  innerRing.rotation.z = 0.35;
  const outerRing = makeDottedRing(2.1, COLOURS.ball, 0.035, 0.55);
  outerRing.rotation.z = -0.5;
  ballGroup.add(innerRing, outerRing);


  /* ------------------------------------------------------------------------
     4. THE COURT: lines, net and a grid of dots
     Real proportions (23.77 m × 10.97 m), scaled down.
     ------------------------------------------------------------------------ */
  const court = new T.Group();
  court.rotation.y = -0.35;
  scene.add(court);

  const SCALE = 0.33;
  const halfLength  = (23.77 * SCALE) / 2;
  const halfDoubles = (10.97 * SCALE) / 2;
  const halfSingles = (8.23 * SCALE) / 2;
  const serviceLine = 6.4 * SCALE;   // distance from the net

  // Each line is [x1, z1, x2, z2] on the ground (the net runs along x = 0)
  const COURT_LINES = [
    [-halfLength, -halfDoubles,  halfLength, -halfDoubles],   // doubles sidelines
    [-halfLength,  halfDoubles,  halfLength,  halfDoubles],
    [-halfLength, -halfDoubles, -halfLength,  halfDoubles],   // baselines
    [ halfLength, -halfDoubles,  halfLength,  halfDoubles],
    [-halfLength, -halfSingles,  halfLength, -halfSingles],   // singles sidelines
    [-halfLength,  halfSingles,  halfLength,  halfSingles],
    [-serviceLine, -halfSingles, -serviceLine, halfSingles],  // service lines
    [ serviceLine, -halfSingles,  serviceLine, halfSingles],
    [-serviceLine, 0, serviceLine, 0],                        // centre service line
  ];
  const linePoints = COURT_LINES.flatMap(([x1, z1, x2, z2]) => [x1, 0, z1, x2, 0, z2]);
  const linesGeometry = new T.BufferGeometry();
  linesGeometry.setAttribute("position", new T.Float32BufferAttribute(linePoints, 3));
  court.add(new T.LineSegments(linesGeometry, new T.LineBasicMaterial({ color: COLOURS.sand, transparent: true, opacity: 0.55 })));

  const net = new T.Mesh(
    new T.PlaneGeometry(halfDoubles * 2.2, 0.36, 22, 4),
    new T.MeshBasicMaterial({ color: COLOURS.sand, wireframe: true, transparent: true, opacity: 0.35 })
  );
  net.rotation.y = Math.PI / 2;
  net.position.y = 0.18;
  court.add(net);

  const gridPoints = [];
  for (let x = -12; x <= 12; x++) {
    for (let z = -9; z <= 9; z++) gridPoints.push(x * 0.6, 0, z * 0.6);
  }
  const gridGeometry = new T.BufferGeometry();
  gridGeometry.setAttribute("position", new T.Float32BufferAttribute(gridPoints, 3));
  court.add(new T.Points(gridGeometry, new T.PointsMaterial({ color: COLOURS.dots, size: 0.04 })));


  /* ------------------------------------------------------------------------
     5. LIVE BARS behind the far baseline (one highlighted in yellow)
     ------------------------------------------------------------------------ */
  const HIGHLIGHT_BAR = 9;
  const bars = [];
  const barMaterial = new T.MeshStandardMaterial({ color: COLOURS.bars, roughness: 0.5, emissive: COLOURS.background });
  const highlightMaterial = new T.MeshStandardMaterial({ color: COLOURS.ball, emissive: 0x3a4a00 });

  for (let i = 0; i < 14; i++) {
    const bar = new T.Mesh(new T.BoxGeometry(0.22, 1, 0.22), i === HIGHLIGHT_BAR ? highlightMaterial : barMaterial);
    bar.position.set(halfLength + 1.2, 0, -2.6 + i * 0.4);
    court.add(bar);
    bars.push(bar);
  }


  /* ------------------------------------------------------------------------
     6. RALLY: a dotted arc over the net and a small ball flying along it
     ------------------------------------------------------------------------ */
  const rallyArc = new T.QuadraticBezierCurve3(
    new T.Vector3(-halfLength * 0.8, 0.1, -1),   // hit
    new T.Vector3(0, 3.2, 0),                    // high point over the net
    new T.Vector3(halfLength * 0.85, 0, 1.1)     // bounce
  );
  court.add(new T.Points(
    new T.BufferGeometry().setFromPoints(rallyArc.getPoints(60)),
    new T.PointsMaterial({ color: COLOURS.ball, size: 0.05, transparent: true, opacity: 0.55 })
  ));
  const rallyBall = new T.Mesh(
    new T.SphereGeometry(0.13, 24, 24),
    new T.MeshStandardMaterial({ color: COLOURS.ball, emissive: 0x4a5a00 })
  );
  court.add(rallyBall);


  /* ------------------------------------------------------------------------
     7. LAYOUT: ball on the right on wide screens, on top on phones
     ------------------------------------------------------------------------ */
  let ballBaseY = 0;

  function fitToScreen() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    const wide = isWide();
    ballBaseY = wide ? 0.25 : 1.6;
    ballGroup.position.set(wide ? 2.4 : 0, ballBaseY, 0);
    ballGroup.scale.setScalar(wide ? 1.15 : 0.95);
    court.position.set(wide ? 2.2 : 0, -2.1, -3.4);
    camera.position.z = wide ? 8.5 : 10.5;
  }

  const resizeWatcher = new ResizeObserver(fitToScreen);
  resizeWatcher.observe(canvas);
  fitToScreen();


  /* ------------------------------------------------------------------------
     8. ANIMATION
     ------------------------------------------------------------------------ */
  const mouse = { x: 0, y: 0 };         // where the mouse is (-0.5 to 0.5)
  const smoothMouse = { x: 0, y: 0 };   // follows the mouse slowly, for a soft camera
  window.addEventListener("pointermove", (event) => {
    mouse.x = event.clientX / window.innerWidth - 0.5;
    mouse.y = event.clientY / window.innerHeight - 0.5;
  }, { passive: true });

  // Only animate while the hero is on screen, to save battery
  let heroVisible = true;
  const visibilityWatcher = new IntersectionObserver(([entry]) => { heroVisible = entry.isIntersecting; });
  visibilityWatcher.observe(canvas);

  const clock = new T.Clock();

  function drawFrame() {
    const time = clock.getElapsedTime();

    smoothMouse.x += (mouse.x - smoothMouse.x) * 0.05;
    smoothMouse.y += (mouse.y - smoothMouse.y) * 0.05;

    // ball: spin and float
    ball.rotation.y = time * 0.5;
    ball.rotation.x = 0.4 + Math.sin(time * 0.3) * 0.2;
    ballGroup.position.y = ballBaseY + Math.sin(time * 1.2) * 0.12;
    innerRing.rotation.y = time * 0.25;
    outerRing.rotation.y = -time * 0.18;

    // bars: each one a slow wave, the highlighted one a little taller
    bars.forEach((bar, i) => {
      const wave = 0.5 + 0.5 * Math.sin(time * 0.9 + i * 0.7);
      const height = 0.4 + 1.1 * wave * (i === HIGHLIGHT_BAR ? 1.4 : 1);
      bar.scale.y = height;
      bar.position.y = height / 2;   // keep the bottom on the ground
    });

    // rally ball: one trip along the arc every ~3 seconds
    rallyBall.position.copy(rallyArc.getPoint((time * 0.35) % 1));

    // camera drifts with the mouse
    camera.position.x = smoothMouse.x * 1.2;
    camera.position.y = 0.6 - smoothMouse.y * 0.8;
    camera.lookAt(isWide() ? 1 : 0, 0, 0);

    renderer.render(scene, camera);
  }

  if (prefersLessMotion) {
    drawFrame();
    resizeWatcher.disconnect();
    new ResizeObserver(() => { fitToScreen(); drawFrame(); }).observe(canvas);
  } else {
    (function loop() {
      if (heroVisible) drawFrame();
      requestAnimationFrame(loop);
    })();
  }

})();
