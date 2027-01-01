/* ==========================================================================
   LANGUAGE SWITCH (assets/js/i18n.js)
   Puts the right words on the page, and runs the language dropdown with
   flags in the header. The words themselves are in assets/js/translations.js;
   you should not need to edit this file to change text.

   In index.html:
     data-i18n="key"             replaces the text of the element
     data-i18n-html="key"        same, but the text may contain HTML (<strong>, <a>)
     data-i18n-attr="alt:key"    fills an attribute; several: "alt:key1; title:key2"

   For other scripts (charts, cards, cookie banner):
     i18n.t("key")                       the text in the current language
     i18n.t("key", { count: 3 })         fills in {count}
     A name from assets/js/settings.js, such as {tennisDataPrice}, is always filled in.
     A part between [ and ] disappears when the price inside it is 0 or empty:
       "a session[, for €{tennisDataPrice}]."  becomes  "a session."
     i18n.onChange(function () {...})    runs again after a language switch

   Which language a visitor gets, first match wins:
     1. ?lang=nl or ?lang=en in the address (handy for sharing a link)
     2. the language they picked before on this site
     3. their browser language (Dutch browsers get Dutch)
     4. DEFAULT_LANGUAGE from translations.js
   ========================================================================== */
(function () {

  const STORAGE_KEY = "language";
  const LANGUAGES = window.LANGUAGES;
  const TEXTS = window.TRANSLATIONS;
  const listeners = [];
  let current = window.DEFAULT_LANGUAGE;


  /* ------------------------------------------------------------------------
     1. LOOKING UP A TEXT
     ------------------------------------------------------------------------ */
  // Each key in translations.js holds one line per language: { en: "...", nl: "..." }
  function t(key, values) {
    const entry = TEXTS[key];
    let text = entry && entry[current];
    if (text === undefined && entry) text = entry[window.DEFAULT_LANGUAGE];   // fall back to English
    if (text === undefined) {
      console.warn(`No translation for "${key}"`);
      return key;
    }
    if (typeof text !== "string") return text;
    // fill in {name} placeholders: the settings (prices), and what the caller gives
    const known = { ...window.SETTINGS, ...values };
    // first drop each [part] that holds a price of 0 (or an empty one)...
    text = text.replace(/\[([^\]]*\{(\w+)\}[^\]]*)\]/g, (match, part, name) => (Number(known[name]) === 0 ? "" : part));
    // ...then fill in what is left
    return text.replace(/\{(\w+)\}/g, (match, name) => (name in known ? known[name] : match));
  }


  /* ------------------------------------------------------------------------
     2. CHOOSING THE START LANGUAGE
     ------------------------------------------------------------------------ */
  const isKnown = (code) => Boolean(code && LANGUAGES[code]);

  function startLanguage() {
    const fromAddress = new URLSearchParams(location.search).get("lang");
    if (isKnown(fromAddress)) return fromAddress;

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (isKnown(saved)) return saved;
    } catch (error) {
      // localStorage can be blocked; carry on
    }

    const browser = (navigator.languages || [navigator.language || ""])
      .map((code) => String(code).slice(0, 2).toLowerCase())
      .find(isKnown);
    return browser || window.DEFAULT_LANGUAGE;
  }


  /* ------------------------------------------------------------------------
     3. PUTTING THE TEXTS ON THE PAGE
     ------------------------------------------------------------------------ */
  function apply(root) {
    root = root || document;

    root.querySelectorAll("[data-i18n]").forEach((element) => {
      element.textContent = t(element.dataset.i18n);
    });
    root.querySelectorAll("[data-i18n-html]").forEach((element) => {
      element.innerHTML = t(element.dataset.i18nHtml);
    });
    root.querySelectorAll("[data-i18n-attr]").forEach((element) => {
      element.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attribute, key] = pair.split(":").map((part) => part.trim());
        if (attribute && key) element.setAttribute(attribute, t(key));
      });
    });
  }

  function applyToHead() {
    document.documentElement.lang = current;
    // Each page has its own title and description. The home page uses "meta.*";
    // another page names its keys in <html data-meta="...">.
    const meta = document.documentElement.dataset.meta || "meta";
    document.title = t(`${meta}.title`);
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", t(`${meta}.description`));
  }


  /* ------------------------------------------------------------------------
     4. SWITCHING LANGUAGE
     ------------------------------------------------------------------------ */
  // remember: false when the language was picked for the visitor, not by them
  function setLanguage(code, remember = true) {
    if (!isKnown(code)) return;
    current = code;
    if (remember) {
      try {
        localStorage.setItem(STORAGE_KEY, code);
      } catch (error) {
        // not remembered, but the switch still works
      }
    }
    applyToHead();
    apply(document);
    updateSwitch();
    listeners.forEach((listener) => listener(code));
  }


  /* ------------------------------------------------------------------------
     5. THE DROPDOWN IN THE HEADER
     Built from LANGUAGES, so a new language shows up by itself.
     ------------------------------------------------------------------------ */
  const switchBox = document.querySelector("[data-lang-switch]");
  let toggle, menu;

  function flagImage(code) {
    return `<img class="flag" src="${LANGUAGES[code].flag}" alt="" width="20" height="14">`;
  }

  function buildSwitch() {
    if (!switchBox) return;

    switchBox.innerHTML = `
      <button type="button" class="lang-toggle" aria-haspopup="true" aria-expanded="false"
              data-i18n-attr="aria-label: lang.choose">
        <span class="lang-current"></span>
        <svg class="lang-chevron" viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5 6 6.5 11 1.5"/></svg>
      </button>
      <ul class="lang-menu" hidden>
        ${Object.keys(LANGUAGES).map((code) => `
          <li><button type="button" data-lang="${code}" lang="${code}">
            ${flagImage(code)}<span>${LANGUAGES[code].name}</span>
          </button></li>`).join("")}
      </ul>`;

    toggle = switchBox.querySelector(".lang-toggle");
    menu = switchBox.querySelector(".lang-menu");

    toggle.addEventListener("click", () => (menu.hidden ? openMenu() : closeMenu()));

    menu.addEventListener("click", (event) => {
      const option = event.target.closest("[data-lang]");
      if (!option) return;
      setLanguage(option.dataset.lang);
      closeMenu();
      toggle.focus();
    });

    // Arrow keys move through the options, Escape closes
    switchBox.addEventListener("keydown", (event) => {
      const options = [...menu.querySelectorAll("[data-lang]")];
      const index = options.indexOf(document.activeElement);
      if (event.key === "Escape" && !menu.hidden) {
        closeMenu();
        toggle.focus();
      } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        if (menu.hidden) openMenu();
        const step = event.key === "ArrowDown" ? 1 : -1;
        options[(index + step + options.length) % options.length].focus();
      }
    });

    // A click anywhere else closes the menu
    document.addEventListener("click", (event) => {
      if (!switchBox.contains(event.target)) closeMenu();
    });
    window.addEventListener("scroll", closeMenu, { passive: true });   // and so does scrolling
  }

  function openMenu() {
    menu.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    const active = menu.querySelector(`[data-lang="${current}"]`);
    if (active) active.focus();
  }

  function closeMenu() {
    if (!menu || menu.hidden) return;
    menu.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
  }

  function updateSwitch() {
    if (!switchBox) return;
    switchBox.querySelector(".lang-current").innerHTML =
      `${flagImage(current)}<span>${current.toUpperCase()}</span>`;
    menu.querySelectorAll("[data-lang]").forEach((option) => {
      option.setAttribute("aria-current", String(option.dataset.lang === current));
    });
  }


  /* ------------------------------------------------------------------------
     6. START
     Runs before the other scripts, so they can use i18n.t right away.
     ------------------------------------------------------------------------ */
  window.i18n = {
    t,
    apply,
    setLanguage,
    get language() { return current; },
    onChange(listener) { listeners.push(listener); },
  };

  buildSwitch();
  setLanguage(startLanguage(), false);

})();
