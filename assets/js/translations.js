/* ==========================================================================
   TRANSLATIONS (assets/js/translations.js)
   ALL the words on the page live here, once in English and once in Dutch.
   This is the only file you edit to change or translate text.

   How it works:
     - In index.html an element points to a key, e.g. data-i18n="nav.about".
     - assets/js/i18n.js puts the text for the chosen language into it.

   To change a text:      edit it below, in both "en" and "nl".
   To add a new text:     add a key to both languages, then put
                          data-i18n="your.key" on the element in index.html.
   To add a language:     add it to LANGUAGES, copy the whole "en" block,
                          translate it, and add a flag in assets/img/flags/.

   Small rules:
     - {name} in a text is filled in by the code (a number, a year...).
     - Keys ending in "Html" may contain simple HTML such as <strong> or <a>.
     - A missing Dutch text falls back to the English one.
   ========================================================================== */

window.LANGUAGES = {
  en: { name: "English",    flag: "assets/img/flags/gb.svg" },
  nl: { name: "Nederlands", flag: "assets/img/flags/nl.svg" },
};

window.DEFAULT_LANGUAGE = "en";

window.TRANSLATIONS = {

  /* ------------------------------------------------------------------------
     ENGLISH
     ------------------------------------------------------------------------ */
  en: {
    // Browser tab and Google snippet
    "meta.title": "Jonathan Gan – Data Product Owner, Entrepreneur & Tennis",
    "meta.description": "Jonathan Gan is a data product owner and entrepreneur in Amsterdam, working with Scrum, DevOps, CI/CD, AI and Claude. Competitive tennis player with a KNLTB singles rating of 6.2.",

    // Header
    "nav.label": "Main",
    "nav.about": "About",
    "nav.passions": "Tennis × Data",
    "nav.work": "Work",
    "nav.contact": "Contact",
    "lang.choose": "Choose language",

    // Hero
    "hero.label": "Introduction",
    "hero.tag.data": "Data analytics",
    "hero.tag.digital": "Digital",
    "hero.tag.tennis": "Tennis",
    "hero.tag.city": "Amsterdam",
    "hero.lead": "I turn data into decisions, and I bring the same energy to the court. Curious, fast-moving and always building something new.",
    "hero.linkedin": "Connect on LinkedIn",
    "hero.passions": "See what drives me",
    "hero.scroll": "Scroll",

    // About
    "about.photoAlt": "Jonathan smiling with a thumbs up next to Rafael Nadal",
    "about.caption": "With Rafa Nadal, one of my tennis heroes",
    "about.title": "Analytical mind, competitive heart",
    "about.bio1Html": "<strong>Facts are non negotiable and we must face them honestly</strong> I work where data meets the digital world: building dashboards, finding the signal in messy numbers and turning it into something people act on. Off the screen you will find me on a tennis court, working on my serve and keeping score of everything. That is the evidence based approach and path to improvements!",
    "about.bio2": "I like ideas that move quickly from a sketch to something real, and I like teams that are honest about what the numbers say.",
    "about.fact.data": "Data",
    "about.fact.dataText": "Your role and company",
    "about.fact.digital": "Digital",
    "about.fact.digitalText": "Tools you use most",
    "about.fact.tennis": "Tennis",
    "about.fact.tennisText": "Your club or level",

    // Tennis × Data
    "passions.title": "Two passions, one way of thinking",
    "passions.lead": "Tennis is a game of patterns, angles and small margins. So is analytics. Here is how they meet.",

    // Serve chart
    "serve.title": "Where my serves land",
    "serve.text": "Every serve is a data point. Tracking where it lands shows what works under pressure.",
    "serve.which": "Which serve",
    "serve.first": "First serve",
    "serve.second": "Second serve",
    "serve.chartLabel": "Tennis court seen from above, with the landing spot of each serve in the service box across the net",
    "serve.in": "In",
    "serve.fault": "Fault",
    "serve.statIn": "Serves in",
    "serve.statWide": "Wide",
    "serve.statBody": "Body",
    "serve.statT": "Down the T",
    "serve.note": "Wide, body and T are shares of serves in.",
    "court.net": "Net",
    "court.server": "Server",
    "court.serviceLine": "Service line",
    "court.baseline": "Baseline",
    "court.t": "T",
    "court.body": "Body",
    "court.wide": "Wide",

    // Product owner skills (the levels are in assets/js/sections.js)
    "po.title": "What I bring as a product owner",
    "po.text": "Turning business goals into a clear backlog, and shipping value in short, measurable sprints with Scrum and DevOps teams.",
    // "po.note": "Placeholder skills and levels. Tell me yours and I will set them.",
    "skill.ownership": "Product ownership",
    "skill.backlog": "Backlog and priorities",
    "skill.scrum": "Scrum",
    "skill.devops": "DevOps and CI/CD",
    "skill.stakeholders": "Stakeholders",
    "skill.data": "Data-driven decisions",

    // KNLTB rating chart
    "rating.title": "{count} seasons: singles rating from {from} to {to}",
    "rating.numberWords": ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"],
    "rating.text": "My official KNLTB rating at the end of each season. In Dutch tennis a lower rating means a stronger player, so the chart is flipped: bigger bars mean better tennis.",
    "rating.singlesNow": "Singles rating now",
    "rating.doublesNow": "Doubles rating now",
    "rating.gainBetter": "Points better in singles since {since}",
    "rating.gainWorse": "Points worse in singles since {since}",
    "rating.matchesTotal": "Rated matches in these seasons",
    "rating.matches": "{count} matches",
    "rating.chartLabel": "Bar chart of my KNLTB singles and doubles rating per season",
    "rating.singles": "Singles",
    "rating.doubles": "Doubles",
    "rating.source": "Source: KNLTB player profile (profiel.knltb.nl), kept in my ratings spreadsheet.",
    // The "Note" column of the Excel file, translated (left as is when not listed)
    "rating.notes": {},

    // Selected work (icons and tool chips are in assets/js/sections.js)
    "work.title": "Selected work",
    "work.placeholder": "Placeholder project",
    "project.data.title": "Data project title",
    "project.data.text": "One line on the problem, what you built and the impact it had.",
    "project.tennis.title": "Tennis analytics side project",
    "project.tennis.text": "For example a match tracker or a serve analysis built from your own sessions.",
    "project.digital.title": "Digital or web project",
    "project.digital.text": "A site, campaign or tool you shipped, and what you learned.",

    // Contact
    "contact.title": "Let's build something, or play a set",
    "contact.text": "Open to conversations about data, digital projects and a good hit on the court.",
    "contact.linkedin": "LinkedIn",
    "contact.instagram": "Instagram @tennis.amateur",
    "contact.whatsapp": "WhatsApp",

    // WhatsApp button (the phone number is in assets/js/whatsapp.js)
    "whatsapp.label": "Chat with me on WhatsApp",
    "whatsapp.message": "Hi Jonathan, I found your website and I would like to get in touch.",

    // Footer
    "footer.privacy": "Privacy",
    "footer.cookies": "Cookie settings",

    // Cookie banner
    "consent.title": "Your privacy",
    "consent.textHtml": "I would like to use analytics to understand how this site is used, so I can improve it. Analytics stays off unless you accept. You can change your choice any time with “Cookie settings” in the footer. <a href=\"privacy.html\">Privacy policy</a>",
    "consent.decline": "Decline",
    "consent.accept": "Accept",
  },


  /* ------------------------------------------------------------------------
     NEDERLANDS
     ------------------------------------------------------------------------ */
  nl: {
    "meta.title": "Jonathan Gan – Data Product Owner, ondernemer & tennis",
    "meta.description": "Jonathan Gan is data product owner en ondernemer in Amsterdam en werkt met Scrum, DevOps, CI/CD, AI en Claude. Fanatiek tennisser met een KNLTB-speelsterkte van 6,2 in het enkelspel.",

    "nav.label": "Hoofdmenu",
    "nav.about": "Over mij",
    "nav.passions": "Tennis × Data",
    "nav.work": "Werk",
    "nav.contact": "Contact",
    "lang.choose": "Kies taal",

    "hero.label": "Introductie",
    "hero.tag.data": "Data-analyse",
    "hero.tag.digital": "Digitaal",
    "hero.tag.tennis": "Tennis",
    "hero.tag.city": "Amsterdam",
    "hero.lead": "Ik vertaal data naar beslissingen, en neem diezelfde energie mee naar de tennisbaan. Nieuwsgierig, snel en altijd iets nieuws aan het bouwen.",
    "hero.linkedin": "Connect op LinkedIn",
    "hero.passions": "Wat mij drijft",
    "hero.scroll": "Scroll",

    "about.photoAlt": "Jonathan lacht en steekt zijn duim op naast Rafael Nadal",
    "about.caption": "Met Rafa Nadal, een van mijn tennishelden",
    "about.title": "Analytisch brein, competitief hart",
    "about.bio1Html": "<strong>Feiten zijn niet onderhandelbaar en we moeten ze eerlijk onder ogen zien.</strong> Ik werk waar data en de digitale wereld samenkomen: dashboards bouwen, het signaal vinden in rommelige cijfers en daar iets van maken waar mensen mee aan de slag gaan. Buiten het scherm vind je me op de tennisbaan, werkend aan mijn service en met overal de score bij. Dat is de evidence-based aanpak en de weg naar verbetering!",
    "about.bio2": "Ik houd van ideeën die snel van schets naar iets echts gaan, en van teams die eerlijk zijn over wat de cijfers zeggen.",
    "about.fact.data": "Data",
    "about.fact.dataText": "Je rol en bedrijf",
    "about.fact.digital": "Digitaal",
    "about.fact.digitalText": "Tools die je het meest gebruikt",
    "about.fact.tennis": "Tennis",
    "about.fact.tennisText": "Je club of niveau",

    "passions.title": "Twee passies, één manier van denken",
    "passions.lead": "Tennis draait om patronen, hoeken en kleine marges. Analytics ook. Zo komen ze samen.",

    "serve.title": "Waar mijn services landen",
    "serve.text": "Elke service is een datapunt. Bijhouden waar hij landt laat zien wat werkt onder druk.",
    "serve.which": "Welke service",
    "serve.first": "Eerste service",
    "serve.second": "Tweede service",
    "serve.chartLabel": "Tennisbaan van bovenaf, met de landingsplek van elke service in het servicevak aan de andere kant van het net",
    "serve.in": "In",
    "serve.fault": "Fout",
    "serve.statIn": "Services in",
    "serve.statWide": "Wijd",
    "serve.statBody": "Op het lichaam",
    "serve.statT": "Door het midden",
    "serve.note": "Wijd, lichaam en midden zijn aandelen van de services die in waren.",
    "court.net": "Net",
    "court.server": "Serveerder",
    "court.serviceLine": "Servicelijn",
    "court.baseline": "Baseline",
    "court.t": "Midden",
    "court.body": "Lichaam",
    "court.wide": "Wijd",

    "po.title": "Wat ik meebreng als product owner",
    "po.text": "Bedrijfsdoelen vertalen naar een heldere backlog, en waarde opleveren in korte, meetbare sprints met Scrum- en DevOps-teams.",
    // "po.note": "Voorbeeldvaardigheden en niveaus. Geef de jouwe door, dan pas ik ze aan.",
    "skill.ownership": "Product ownership",
    "skill.backlog": "Backlog en prioriteiten",
    "skill.scrum": "Scrum",
    "skill.devops": "DevOps en CI/CD",
    "skill.stakeholders": "Stakeholders",
    "skill.data": "Datagedreven beslissen",

    "rating.title": "{count} seizoenen: enkelspel-rating van {from} naar {to}",
    "rating.numberWords": ["Nul", "Eén", "Twee", "Drie", "Vier", "Vijf", "Zes", "Zeven", "Acht", "Negen", "Tien"],
    "rating.text": "Mijn officiële KNLTB-rating aan het eind van elk seizoen. In het Nederlandse tennis betekent een lagere rating een sterkere speler, dus de grafiek is omgedraaid: grotere balken betekenen beter tennis.",
    "rating.singlesNow": "Enkelspel-rating nu",
    "rating.doublesNow": "Dubbelspel-rating nu",
    "rating.gainBetter": "Punten beter in het enkelspel sinds {since}",
    "rating.gainWorse": "Punten slechter in het enkelspel sinds {since}",
    "rating.matchesTotal": "Gespeelde ratingwedstrijden in deze seizoenen",
    "rating.matches": "{count} wedstrijden",
    "rating.chartLabel": "Staafdiagram van mijn KNLTB-rating in het enkel- en dubbelspel per seizoen",
    "rating.singles": "Enkel",
    "rating.doubles": "Dubbel",
    "rating.source": "Bron: KNLTB-spelersprofiel (profiel.knltb.nl), bijgehouden in mijn ratingspreadsheet.",
    "rating.notes": {
      "Start": "Start",
      "autumn 2023": "najaar 2023",
      "end of season": "einde seizoen",
      "now": "nu",
    },

    "work.title": "Geselecteerd werk",
    "work.placeholder": "Voorbeeldproject",
    "project.data.title": "Titel dataproject",
    "project.data.text": "Eén regel over het probleem, wat je bouwde en welk effect het had.",
    "project.tennis.title": "Tennisanalyse als zijproject",
    "project.tennis.text": "Bijvoorbeeld een wedstrijdtracker of een service-analyse op basis van je eigen trainingen.",
    "project.digital.title": "Digitaal of webproject",
    "project.digital.text": "Een site, campagne of tool die je hebt opgeleverd, en wat je ervan leerde.",

    "contact.title": "Laten we iets bouwen, of een setje spelen",
    "contact.text": "Altijd in voor een gesprek over data, digitale projecten en een goede bal op de baan.",
    "contact.linkedin": "LinkedIn",
    "contact.instagram": "Instagram @tennis.amateur",
    "contact.whatsapp": "WhatsApp",

    "whatsapp.label": "Chat met mij via WhatsApp",
    "whatsapp.message": "Hoi Jonathan, ik kwam via je website en wil graag contact opnemen.",

    "footer.privacy": "Privacy",
    "footer.cookies": "Cookie-instellingen",

    "consent.title": "Jouw privacy",
    "consent.textHtml": "Ik gebruik graag analytics om te begrijpen hoe deze site wordt gebruikt, zodat ik hem kan verbeteren. Analytics blijft uit tenzij je akkoord gaat. Je kunt je keuze altijd wijzigen via “Cookie-instellingen” onderaan de pagina. <a href=\"privacy.html\">Privacybeleid</a>",
    "consent.decline": "Weigeren",
    "consent.accept": "Accepteren",
  },
};
