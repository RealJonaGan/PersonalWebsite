/* ==========================================================================
   COOKIE CONSENT AND GOOGLE ANALYTICS (assets/js/consent.js)
   Same rules as the consent.js on the current jonathan-gan.com:
     1. Google Analytics loads ONLY after the visitor clicks Accept.
     2. The choice is remembered for about 6 months.
     3. "Cookie settings" in the footer opens the banner again.
   Extra: clicks on links with data-track="..." are sent to Analytics
   as a "social_click" event, so you can see who goes to LinkedIn or Instagram.
   ========================================================================== */
(function () {

  /* ------------------------------------------------------------------------
     1. SETTINGS
     ------------------------------------------------------------------------ */
  const STORAGE_KEY = "consent_v1";                    // same key as the current site, so earlier choices still count
  const MAX_AGE_MS  = 1000 * 60 * 60 * 24 * 180;       // ask again after about 6 months
  const GA_ID       = "G-KEDYZ91RNH";                  // your Google Analytics 4 measurement ID
  let analyticsLoaded = false;


  /* ------------------------------------------------------------------------
     2. GOOGLE ANALYTICS: runs only after Accept
     ------------------------------------------------------------------------ */
  function loadAnalytics() {
    if (analyticsLoaded) return;
    analyticsLoaded = true;

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { anonymize_ip: true });   // do not store full IP addresses
  }

  // Sends one event to Analytics, but only if the visitor accepted
  function trackEvent(name, details) {
    if (analyticsLoaded && window.gtag) {
      window.gtag("event", name, details);
    }
  }


  /* ------------------------------------------------------------------------
     3. REMEMBERING THE CHOICE
     ------------------------------------------------------------------------ */
  function readChoice() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      const isValid = saved && typeof saved.analytics === "boolean";
      const isFresh = saved && Date.now() - saved.ts < MAX_AGE_MS;
      if (isValid && isFresh) return saved;
    } catch (error) {
      // localStorage can be blocked; then we simply ask again
    }
    return null;
  }

  function saveChoice(acceptsAnalytics) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ analytics: acceptsAnalytics, ts: Date.now() }));
    } catch (error) {
      // nothing to do: the banner will show again next visit
    }
  }


  /* ------------------------------------------------------------------------
     4. THE BANNER
     ------------------------------------------------------------------------ */
  function closeBanner(opener) {
    const banner = document.getElementById("consent-banner");
    if (banner) banner.remove();
    if (opener && opener.isConnected) opener.focus();   // give keyboard focus back
  }

  function showBanner(opener) {
    if (document.getElementById("consent-banner")) return;   // already open

    const wasAccepted = (readChoice() || {}).analytics === true;

    const banner = document.createElement("section");
    banner.id = "consent-banner";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-labelledby", "consent-title");
    banner.innerHTML = `
      <h2 id="consent-title">Your privacy</h2>
      <p>
        I would like to use analytics to understand how this site is used, so I can improve it.
        Analytics stays off unless you accept. You can change your choice any time with
        “Cookie settings” in the footer. <a href="privacy.html">Privacy policy</a>
      </p>
      <div class="consent-actions">
        <button type="button" class="consent-btn" data-choice="decline">Decline</button>
        <button type="button" class="consent-btn" data-choice="accept">Accept</button>
      </div>`;

    banner.addEventListener("click", (event) => {
      const choice = event.target.getAttribute && event.target.getAttribute("data-choice");
      if (!choice) return;

      const accepted = choice === "accept";
      saveChoice(accepted);
      closeBanner(opener);

      if (accepted) loadAnalytics();
      else if (wasAccepted) location.reload();   // reload so Analytics really stops after a withdrawal
    });

    // Escape closes the banner, but only once a choice exists
    banner.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && readChoice()) closeBanner(opener);
    });

    document.body.appendChild(banner);
    banner.querySelector("button").focus({ preventScroll: true });
  }


  /* ------------------------------------------------------------------------
     5. START
     ------------------------------------------------------------------------ */
  document.addEventListener("click", (event) => {
    if (!event.target.closest) return;

    // "Cookie settings" button in the footer
    const settingsButton = event.target.closest("[data-consent-open]");
    if (settingsButton) {
      event.preventDefault();
      showBanner(settingsButton);
      return;
    }

    // Links marked with data-track (LinkedIn, Instagram)
    const trackedLink = event.target.closest("[data-track]");
    if (trackedLink) {
      trackEvent("social_click", { network: trackedLink.dataset.track, link_url: trackedLink.href });
    }
  });

  const savedChoice = readChoice();
  if (!savedChoice) showBanner();
  else if (savedChoice.analytics) loadAnalytics();

})();
