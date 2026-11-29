/* ==========================================================================
   COOKIE CONSENT (assets/consent.js)
   What this file does:
     1. Remembers the visitor's choice (accept or decline analytics)
     2. Loads Google Analytics ONLY after the visitor accepts
     3. Shows the consent banner, and lets visitors change their choice
        later with "Cookie settings" in the footer
   Declining is as easy as accepting, and nothing is loaded before a choice.
   ========================================================================== */
(function () {

  /* ------------------------------------------------------------------------
     1. SETTINGS
     ------------------------------------------------------------------------ */
  const KEY = "consent_v1";                      // name under which the choice is saved in the browser
  const MAX_AGE_MS = 1000 * 60 * 60 * 24 * 180;  // ask again after about 6 months
  const GA_ID = "G-KEDYZ91RNH";                  // your Google Analytics 4 measurement ID
  let analyticsLoaded = false;                   // makes sure analytics is started only once


  /* ------------------------------------------------------------------------
     2. ANALYTICS: runs ONLY after a visitor accepts
     To use another analytics tool, replace the code inside this function.
     ------------------------------------------------------------------------ */
  function loadAnalytics() {
    if (analyticsLoaded) return;
    analyticsLoaded = true;

    // Load the Google Analytics script
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);

    // Start tracking (anonymize_ip = do not store the full IP address)
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { anonymize_ip: true });
  }


  /* ------------------------------------------------------------------------
     3. REMEMBERING THE CHOICE
     ------------------------------------------------------------------------ */

  // Reads the saved choice. Returns nothing if there is none or it is too old.
  function read() {
    try {
      const v = JSON.parse(localStorage.getItem(KEY));
      if (v && typeof v.analytics === "boolean" && Date.now() - v.ts < MAX_AGE_MS) return v;
    } catch {}
    return null;
  }

  // Saves the choice together with the time it was made
  function save(analytics) {
    try { localStorage.setItem(KEY, JSON.stringify({ analytics, ts: Date.now() })); } catch {}
  }


  /* ------------------------------------------------------------------------
     4. THE BANNER
     ------------------------------------------------------------------------ */

  // Removes the banner and puts the keyboard focus back where it was
  function closeBanner(opener) {
    const b = document.getElementById("consent-banner");
    if (b) b.remove();
    if (opener && opener.isConnected) opener.focus();
  }

  // Builds and shows the banner (the look is in assets/style.css, section 10)
  function showBanner(opener) {
    if (document.getElementById("consent-banner")) return;      // already visible
    const wasAccepted = (read() || {}).analytics === true;      // true if analytics was on before

    const box = document.createElement("section");
    box.id = "consent-banner";
    box.setAttribute("role", "region");
    box.setAttribute("aria-labelledby", "consent-title");
    box.innerHTML =
      '<h2 id="consent-title">Your privacy</h2>' +
      "<p>I would like to use analytics to understand how this site is used, so I can improve it. " +
      "Analytics stays off unless you accept. You can change your choice at any time with “Cookie settings” in the footer. " +
      '<a href="privacy.html">Privacy policy</a></p>' +
      '<div class="consent-actions">' +
      '<button type="button" class="consent-btn" data-choice="decline">Decline</button>' +
      '<button type="button" class="consent-btn" data-choice="accept">Accept</button>' +
      "</div>";

    // Click on Accept or Decline
    box.addEventListener("click", (e) => {
      const choice = e.target.getAttribute && e.target.getAttribute("data-choice");
      if (!choice) return;
      const accept = choice === "accept";
      save(accept);
      closeBanner(opener);
      if (accept) loadAnalytics();
      else if (wasAccepted) location.reload(); // makes sure analytics stops running after withdrawal
    });

    // Escape closes the banner, but only if a choice was already made earlier
    box.addEventListener("keydown", (e) => { if (e.key === "Escape" && read()) closeBanner(opener); });

    document.body.appendChild(box);
    box.querySelector("button").focus(); // keyboard users land on the banner
  }


  /* ------------------------------------------------------------------------
     5. START
     ------------------------------------------------------------------------ */

  // "Cookie settings" link in the footer re-opens the banner
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("[data-consent-open]");
    if (t) { e.preventDefault(); showBanner(t); }
  });

  // No saved choice: ask. Saved "accept": start analytics. Saved "decline": do nothing.
  const saved = read();
  if (!saved) showBanner();
  else if (saved.analytics) loadAnalytics();
})();
