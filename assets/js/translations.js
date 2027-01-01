/* ==========================================================================
   TRANSLATIONS (assets/js/translations.js)
   ALL the words on the page live here. Every text has its English (en) and
   Dutch (nl) version right next to each other, so you change both in one spot.
   This is the only file you edit to change or translate text.

   How it works:
     - In index.html an element points to a key, e.g. data-i18n="nav.about".
     - assets/js/i18n.js puts the text for the chosen language into it.

   To change a text:   find its key below and edit the en and nl lines.
   To add a new text:  add a new key with an en and an nl line, then put
                       data-i18n="your.key" on the element in index.html.
   To add a language:  add it to LANGUAGES, add a flag in assets/img/flags/,
                       and add a line for it (e.g. de: "...") under each key.

   Small rules:
     - {name} in a text is filled in by the code (a number, a year...).
     - {tennisDataPrice} and {videoAnalysisPrice} come from assets/js/settings.js.
     - Put the words around a price between [ and ]. That part is left out while
       the price is 0: "a session[, for €{tennisDataPrice}]."
     - Keys ending in "Html" may contain simple HTML such as <strong> or <a>.
     - A missing Dutch line falls back to the English one.
   ========================================================================== */

window.LANGUAGES = {
  en: { name: "English",    flag: "assets/img/flags/gb.svg" },
  nl: { name: "Nederlands", flag: "assets/img/flags/nl.svg" },
};

window.DEFAULT_LANGUAGE = "en";

window.TRANSLATIONS = {
  // ---- Browser tab and Google snippet ----
  "meta.title": {
    en: "Jonathan Gan – Data Product Owner, Entrepreneur & Tennis",
    nl: "Jonathan Gan – Data Product Owner, ondernemer & tennis",
  },
  "meta.description": {
    en: "Jonathan Gan is a data product owner and entrepreneur in Amsterdam, working with Scrum, DevOps, CI/CD en AI. Competitive tennis player with currently a KNLTB singles rating of 6.2.",
    nl: "Jonathan Gan is data product owner en ondernemer in Amsterdam en werkt met Scrum, DevOps, CI/CD, AI. Fanatiek tennisser met een huidige KNLTB-speelsterkte van 6,2 in het enkelspel.",
  },

  // ---- Header ----
  "nav.label": {
    en: "Main",
    nl: "Hoofdmenu",
  },
  "nav.about": {
    en: "About",
    nl: "Over mij",
  },
  "nav.passions": {
    en: "Tennis × Data",
    nl: "Tennis × Data",
  },
  "nav.services": {
    en: "Services",
    nl: "Diensten",
  },
  "nav.work": {
    en: "Work",
    nl: "Werk",
  },
  "nav.contact": {
    en: "Contact",
    nl: "Contact",
  },
  "lang.choose": {
    en: "Choose language",
    nl: "Kies taal",
  },

  // ---- Hero ----
  "hero.label": {
    en: "Introduction",
    nl: "Introductie",
  },
  "hero.tag.data": {
    en: "Data analytics",
    nl: "Data-analyse",
  },
  "hero.tag.digital": {
    en: "Digital",
    nl: "Digitaal",
  },
  "hero.tag.tennis": {
    en: "Tennis",
    nl: "Tennis",
  },
  "hero.tag.city": {
    en: "Amsterdam",
    nl: "Amsterdam",
  },
  "hero.lead": {
    en: "I turn data into decisions, and I bring the same energy to the court. Curious, fast-moving and always building something new.",
    nl: "Ik vertaal data naar beslissingen, en neem diezelfde energie mee naar de tennisbaan. Nieuwsgierig, snel en altijd iets nieuws aan het bouwen.",
  },
  "hero.linkedin": {
    en: "Connect on LinkedIn",
    nl: "Connect op LinkedIn",
  },
  "hero.passions": {
    en: "See what drives me",
    nl: "Wat mij drijft",
  },
  "hero.scroll": {
    en: "Scroll",
    nl: "Scroll",
  },

  // ---- About ----
  "about.photoAlt": {
    en: "Jonathan smiling with a thumbs up next to Rafael Nadal",
    nl: "Jonathan lacht en steekt zijn duim op naast Rafael Nadal",
  },
  "about.caption": {
    en: "With Rafa Nadal, one of my tennis heroes",
    nl: "Met Rafa Nadal, een van mijn tennishelden",
  },
  "about.title": {
    en: "Analytical mind, competitive heart",
    nl: "Analytisch brein, competitief hart",
  },
  "about.bio1Html": {
    en: "<strong>Facts are non negotiable and we must face them honestly</strong> I work where data meets the digital world: building dashboards, finding the signal in messy numbers and turning it into something people can act on. Off the screen you will find me on a tennis court, working on my serve and keeping score of everything. I use modern technology to bring the knowledge of professionals to the field of amateurs. That is the evidence based approach and the path to faster improvements!",
    nl: "<strong>Feiten zijn niet onderhandelbaar en we moeten ze eerlijk onder ogen zien.</strong> Ik werk waar data en de digitale wereld samenkomen: dashboards bouwen, het signaal vinden in rommelige cijfers en daar iets van maken waar mensen mee aan de slag gaan. Buiten het scherm vind je me op de tennisbaan, werkend aan mijn service of een ander onderdeel van mijn spel. Hierbij gebruik ik moderne technology om de kennis van professionele atleten toe te passen op amateurs niveau. Dat is de evidence-based aanpak en de weg naar sneller verbetering!",
  },
  "about.bio2": {
    en: "I like ideas that move quickly from a sketch to something real, and I like teams that are honest about what the numbers say.",
    nl: "Ik houd van ideeën die snel van schets naar iets echts gaan, en van teams die eerlijk zijn over wat de cijfers zeggen.",
  },
  "about.fact.data": {
    en: "Data",
    nl: "Data",
  },
  "about.fact.dataText": {
    en: "Product owner and business owner",
    nl: "Product owner en business owner",
  },
  "about.fact.digital": {
    en: "Digital",
    nl: "Digitaal",
  },
  "about.fact.digitalText": {
    en: "PowerBI, Python, Claude.code",
    nl: "PowerBI, Python, Claude.code",
  },
  "about.fact.tennis": {
    en: "Tennis",
    nl: "Tennis",
  },
  "about.fact.tennisText": {
    en: "HLTC Hoogerheide",
    nl: "HLTC Hoogerheide",
  },

  // ---- Tennis × Data ----
  "passions.title": {
    en: "Two passions, one way of thinking",
    nl: "Twee passies, één manier van denken",
  },
  "passions.lead": {
    en: "Tennis is a game of patterns, angles and small margins. So is analytics. Here is how they meet.",
    nl: "Tennis draait om patronen, hoeken en kleine marges. Analytics ook. Zo komen ze samen.",
  },

  // ---- Serve chart ----
  "serve.title": {
    en: "Where my serves land",
    nl: "Waar mijn services landen",
  },
  "serve.text": {
    en: "Every serve is a data point. Tracking where it lands shows what works under pressure.",
    nl: "Elke service is een datapunt. Bijhouden waar hij landt laat zien wat werkt onder druk.",
  },
  "serve.which": {
    en: "Which serve",
    nl: "Welke service",
  },
  "serve.first": {
    en: "First serve",
    nl: "Eerste service",
  },
  "serve.second": {
    en: "Second serve",
    nl: "Tweede service",
  },
  "serve.chartLabel": {
    en: "Tennis court seen from above, with the landing spot of each serve in the service box across the net",
    nl: "Tennisbaan van bovenaf, met de landingsplek van elke service in het servicevak aan de andere kant van het net",
  },
  "serve.in": {
    en: "In",
    nl: "In",
  },
  "serve.fault": {
    en: "Fault",
    nl: "Fout",
  },
  "serve.statIn": {
    en: "Serves in",
    nl: "Services in",
  },
  "serve.statWide": {
    en: "Wide",
    nl: "Wijd",
  },
  "serve.statBody": {
    en: "Body",
    nl: "Op het lichaam",
  },
  "serve.statT": {
    en: "Down the T",
    nl: "Door het midden",
  },
  "serve.note": {
    en: "Wide, body and T are shares of serves in.",
    nl: "Wijd, lichaam en midden zijn aandelen van de services die in waren.",
  },
  "court.net": {
    en: "Net",
    nl: "Net",
  },
  "court.server": {
    en: "Server",
    nl: "Serveerder",
  },
  "court.serviceLine": {
    en: "Service line",
    nl: "Servicelijn",
  },
  "court.baseline": {
    en: "Baseline",
    nl: "Baseline",
  },
  "court.t": {
    en: "T",
    nl: "Midden",
  },
  "court.body": {
    en: "Body",
    nl: "Lichaam",
  },
  "court.wide": {
    en: "Wide",
    nl: "Wijd",
  },

  // ---- Product owner skills (the levels are in assets/js/sections.js) ----
  "po.title": {
    en: "What I bring as a product owner",
    nl: "Wat ik meebreng als product owner",
  },
  "po.text": {
    en: "Turning business goals into a clear backlog, and shipping value in short, measurable sprints with Scrum and DevOps teams.",
    nl: "Bedrijfsdoelen vertalen naar een heldere backlog, en waarde opleveren in korte, meetbare sprints met Scrum- en DevOps-teams.",
  },
  // Switched off (no longer shown on the page):
  // "po.note": {
  //   en: "Placeholder skills and levels. Tell me yours and I will set them.",
  //   nl: "Voorbeeldvaardigheden en niveaus. Geef de jouwe door, dan pas ik ze aan.",
  // },
  "skill.ownership": {
    en: "Product ownership",
    nl: "Product ownership",
  },
  "skill.backlog": {
    en: "Backlog and priorities",
    nl: "Backlog en prioriteiten",
  },
  "skill.scrum": {
    en: "Scrum",
    nl: "Scrum",
  },
  "skill.devops": {
    en: "DevOps and CI/CD",
    nl: "DevOps en CI/CD",
  },
  "skill.stakeholders": {
    en: "Stakeholders",
    nl: "Stakeholders",
  },
  "skill.data": {
    en: "Data-driven decisions",
    nl: "Datagedreven beslissen",
  },

  // ---- KNLTB rating chart ----
  "rating.title": {
    en: "{count} seasons: singles rating from {from} to {to}",
    nl: "{count} seizoenen: enkelspel-rating van {from} naar {to}",
  },
  "rating.numberWords": {
    en: ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"],
    nl: ["Nul", "Eén", "Twee", "Drie", "Vier", "Vijf", "Zes", "Zeven", "Acht", "Negen", "Tien"],
  },
  "rating.text": {
    en: "My official KNLTB rating at the end of each season. In Dutch tennis a lower rating means a stronger player, so the chart is flipped: bigger bars mean better tennis.",
    nl: "Mijn officiële KNLTB-rating aan het eind van elk seizoen. In het Nederlandse tennis betekent een lagere rating een sterkere speler, dus de grafiek is omgedraaid: grotere balken betekenen beter tennis.",
  },
  "rating.singlesNow": {
    en: "Singles rating now",
    nl: "Enkelspel-rating nu",
  },
  "rating.doublesNow": {
    en: "Doubles rating now",
    nl: "Dubbelspel-rating nu",
  },
  "rating.gainBetter": {
    en: "Points better in singles since {since}",
    nl: "Punten beter in het enkelspel sinds {since}",
  },
  "rating.gainWorse": {
    en: "Points worse in singles since {since}",
    nl: "Punten slechter in het enkelspel sinds {since}",
  },
  "rating.matchesTotal": {
    en: "Rated matches in these seasons",
    nl: "Gespeelde ratingwedstrijden in deze seizoenen",
  },
  "rating.matches": {
    en: "{count} matches",
    nl: "{count} wedstrijden",
  },
  "rating.chartLabel": {
    en: "Bar chart of my KNLTB singles and doubles rating per season",
    nl: "Staafdiagram van mijn KNLTB-rating in het enkel- en dubbelspel per seizoen",
  },
  "rating.singles": {
    en: "Singles",
    nl: "Enkel",
  },
  "rating.doubles": {
    en: "Doubles",
    nl: "Dubbel",
  },
  "rating.source": {
    en: "Source: KNLTB player profile (profiel.knltb.nl), kept in my ratings spreadsheet.",
    nl: "Bron: KNLTB-spelersprofiel (profiel.knltb.nl), bijgehouden in mijn ratingspreadsheet.",
  },
  // The "Note" column of the Excel file, translated (left as is when not listed)
  "rating.notes": {
    en: {},
    nl: {
      "Start": "Start",
      "autumn 2023": "najaar 2023",
      "end of season": "einde seizoen",
      "now": "nu",
    },
  },

  // ---- Services (home page) ----
  "services.title": {
    en: "Services",
    nl: "Diensten",
  },
  "services.analysis.title": {
    en: "Tennis × Data analysis session",
    nl: "Tennis × Data-analysesessie",
  },
  "services.analysis.text": {
    en: "We play a set and record it, then I do a full analysis of your game. The report helps you find your next target.",
    nl: "We spelen een set en nemen die op, daarna analyseer ik je spel volledig. Met het rapport vind je je volgende doel.",
  },
  "services.analysis.terms": {
    en: "One-hour session, court costs and report included",
    nl: "Sessie van een uur, inclusief baankosten en rapport",
  },
  "services.analysis.link": {
    en: "See the session",
    nl: "Bekijk de sessie",
  },
  "services.video.title": {
    en: "Data analysis of your own video",
    nl: "Data-analyse van je eigen video",
  },
  "services.video.text": {
    en: "Send me a video of your own match and receive the analysis report.",
    nl: "Stuur me een video van je eigen wedstrijd en ontvang het analyserapport.",
  },
  "services.video.terms": {
    en: "Analysis report of your own video",
    nl: "Analyserapport van je eigen video",
  },
  "services.video.link": {
    en: "See how it works",
    nl: "Bekijk hoe het werkt",
  },

  // ---- Tennis analysis page (tennis-analysis.html) ----
  "analysis.meta.title": {
    en: "Tennis analysis session – Tennis × Data by Jonathan Gan",
    nl: "Tennisanalyse-sessie – Tennis × Data door Jonathan Gan",
  },
  "analysis.meta.description": {
    en: "Book a one-hour tennis analysis session with Jonathan Gan. We play a set and record it, and you get a full analysis of your game.",
    nl: "Boek een tennisanalyse van een uur met Jonathan Gan. We spelen een set en nemen die op, en jij krijgt een volledige analyse van je spel.",
  },
  "analysis.price": {
    en: "[€{tennisDataPrice}]",
    nl: "[€ {tennisDataPrice}]",
  },
  "analysis.title": {
    en: "Train smarter, not harder",
    nl: "Train slimmer, niet harder",
  },
  "analysis.lead": {
    en: "Book a tennis analysis session with me. We play a set and record it, then I do a full analysis of your game, so you can find your next target.",
    nl: "Boek een tennisanalyse met mij. We spelen een set en nemen die op, daarna analyseer ik je spel volledig, zodat jij je volgende doel vindt.",
  },
  "analysis.terms": {
    en: "One-hour session, including court costs and your report",
    nl: "Sessie van een uur, inclusief baankosten en je rapport",
  },
  "analysis.book": {
    en: "Book on WhatsApp",
    nl: "Boek via WhatsApp",
  },
  "analysis.howLink": {
    en: "How it works",
    nl: "Zo werkt het",
  },
  "analysis.whatsappMessage": {
    en: "Hi Jonathan, I would like to book a tennis analysis session[ (€{tennisDataPrice})].",
    nl: "Hoi Jonathan, ik wil graag een tennisanalyse-sessie boeken[ (€ {tennisDataPrice})].",
  },
  "analysis.how.title": {
    en: "From one set to your next target",
    nl: "Van één set naar je volgende doel",
  },
  "analysis.step1.title": {
    en: "We play a set",
    nl: "We spelen een set",
  },
  "analysis.step1.text": {
    en: "You and me on court, in a one-hour session. The whole set is recorded on video.",
    nl: "Jij en ik op de baan, in een sessie van een uur. De hele set wordt op video opgenomen.",
  },
  "analysis.step2.title": {
    en: "I analyse your game",
    nl: "Ik analyseer je spel",
  },
  "analysis.step2.text": {
    en: "Afterwards I go through the recording and do a full analysis of you as a player.",
    nl: "Daarna neem ik de opname door en maak ik een volledige analyse van jou als speler.",
  },
  "analysis.step3.title": {
    en: "You get your report",
    nl: "Je krijgt je rapport",
  },
  "analysis.step3.text": {
    en: "I send the report to you. Use it to choose the next target for your training.",
    nl: "Ik stuur het rapport naar je toe. Kies daarmee het volgende doel voor je training.",
  },
  "analysis.report.title": {
    en: "What your report shows",
    nl: "Wat er in je rapport staat",
  },
  "analysis.report.text": {
    en: "Facts from your own set, instead of a feeling about how it went.",
    nl: "Feiten uit je eigen set, in plaats van een gevoel over hoe het ging.",
  },
  "analysis.report.points.title": {
    en: "How every point ended",
    nl: "Hoe elk punt eindigde",
  },
  "analysis.report.points.text": {
    en: "Your winners and your errors, with errors split into forced and unforced.",
    nl: "Je winners en je fouten, met de fouten verdeeld in afgedwongen en onnodig.",
  },
  "analysis.report.serve.title": {
    en: "Your serve",
    nl: "Je service",
  },
  "analysis.report.serve.text": {
    en: "First and second serve percentages, with an estimate of your serve speed.",
    nl: "Percentages van je eerste en tweede service, met een schatting van je servicesnelheid.",
  },
  "analysis.report.placement.title": {
    en: "Where the ball lands",
    nl: "Waar de bal landt",
  },
  "analysis.report.placement.text": {
    en: "The placement of your serves and shots, drawn on a court.",
    nl: "De plaatsing van je services en slagen, getekend op een baan.",
  },
  "analysis.report.strokes.title": {
    en: "Stroke by stroke",
    nl: "Slag voor slag",
  },
  "analysis.report.strokes.text": {
    en: "How often each stroke, such as your forehand and backhand, stays in play.",
    nl: "Hoe vaak elke slag, zoals je forehand en backhand, in het spel blijft.",
  },
  "sample.title": {
    en: "See a sample report",
    nl: "Bekijk een voorbeeldrapport",
  },
  "sample.text": {
    en: "This is a real one: a single game I served, 8 points long. I left out my opponent's name. Yours covers the set we play.",
    nl: "Dit is een echt rapport: één game waarin ik serveerde, van 8 punten. De naam van mijn tegenstander heb ik weggelaten. Dat van jou gaat over de set die we spelen.",
  },
  "sample.open": {
    en: "Open the report (PDF)",
    nl: "Open het rapport (pdf, Engels)",
  },
  "sample.page1Alt": {
    en: "Page 1 of the sample report: points won, serve percentages, a court with landing spots and how each point ended",
    nl: "Pagina 1 van het voorbeeldrapport: gewonnen punten, servicepercentages, een baan met landingsplekken en hoe elk punt eindigde",
  },
  "sample.page2Alt": {
    en: "Page 2 of the sample report: ATP metrics for serve and return",
    nl: "Pagina 2 van het voorbeeldrapport: ATP-statistieken voor service en return",
  },
  "video.title": {
    en: "Already have a match on video?",
    nl: "Heb je al een wedstrijd op video?",
  },
  "video.text": {
    en: "Then we do not have to play first. Send me your own video, I do the data analysis and you receive the analysis report.",
    nl: "Dan hoeven we niet eerst te spelen. Stuur me je eigen video, ik doe de data-analyse en jij ontvangt het analyserapport.",
  },
  "video.price": {
    en: "[€{videoAnalysisPrice}]",
    nl: "[€ {videoAnalysisPrice}]",
  },
  "video.terms": {
    en: "Analysis of your own video, including the report",
    nl: "Analyse van je eigen video, inclusief het rapport",
  },
  "video.book": {
    en: "Send your video",
    nl: "Stuur je video",
  },
  "video.note": {
    en: "Send me the video with WeTransfer: paste the link in WhatsApp, which opens with the button. Or give it to me in person with AirDrop.",
    nl: "Stuur de video met WeTransfer: plak de link in WhatsApp, dat opent met de knop. Of geef hem persoonlijk aan mij met AirDrop.",
  },
  "video.whatsappMessage": {
    en: "Hi Jonathan, I have a video of my own match and I would like to receive an analysis report.",
    nl: "Hoi Jonathan, ik heb een video van mijn eigen wedstrijd en wil graag een analyserapport ontvangen.",
  },
  "analysis.book.title": {
    en: "Ready to find your next target?",
    nl: "Klaar voor je volgende doel?",
  },
  "analysis.book.text": {
    en: "One hour on court, a recorded set and a full analysis in your report[, for €{tennisDataPrice}], court costs included. Send me a message and we will pick a time.",
    nl: "Een uur op de baan, een opgenomen set en een volledige analyse in je rapport[, voor € {tennisDataPrice}], inclusief baankosten. Stuur me een bericht, dan prikken we een moment.",
  },

  // ---- Example rally on the tennis analysis page (assets/js/rally-replay.js) ----
  "rally.title": {
    en: "An example rally, shot by shot",
    nl: "Een voorbeeldrally, slag voor slag",
  },
  "rally.replay": {
    en: "Replay",
    nl: "Opnieuw",
  },
  "rally.chartLabel": {
    en: "Example rally of five shots on a tennis court seen from above, from a wide serve to a winner down the line",
    nl: "Voorbeeldrally van vijf slagen op een tennisbaan van bovenaf, van een service naar buiten tot een winner langs de lijn",
  },
  "rally.serve": {
    en: "Serve, out wide",
    nl: "Service naar buiten",
  },
  "rally.return": {
    en: "Return, cross-court",
    nl: "Return, cross",
  },
  "rally.deep": {
    en: "Cross-court, deep",
    nl: "Cross, diep",
  },
  "rally.short": {
    en: "Cross-court, short",
    nl: "Cross, kort",
  },
  "rally.winner": {
    en: "Winner, down the line",
    nl: "Winner langs de lijn",
  },

  // ---- Selected work (icons and tool chips are in assets/js/sections.js) ----
  "work.title": {
    en: "Selected work",
    nl: "Geselecteerd werk",
  },
  "work.placeholder": {
    en: "Placeholder project",
    nl: "Voorbeeldproject",
  },
  "project.data.title": {
    en: "Data project title",
    nl: "Titel dataproject",
  },
  "project.data.text": {
    en: "One line on the problem, what you built and the impact it had.",
    nl: "Eén regel over het probleem, wat je bouwde en welk effect het had.",
  },
  "project.tennis.title": {
    en: "Tennis × Data match analysis",
    nl: "Tennis × Data-wedstrijdanalyse",
  },
  "project.tennis.text": {
    en: "I turn a match video into a report that shows where serves and shots land, and how every point ended.",
    nl: "Ik maak van een wedstrijdvideo een rapport dat laat zien waar services en slagen landen, en hoe elk punt eindigde.",
  },
  "project.tennis.link": {
    en: "See the session and a sample report",
    nl: "Bekijk de sessie en een voorbeeldrapport",
  },

  // ---- Contact ----
  "contact.title": {
    en: "Let's build something, or play a set",
    nl: "Laten we iets bouwen, of een setje spelen",
  },
  "contact.text": {
    en: "Open to conversations about data, digital projects and a good hit on the court.",
    nl: "Altijd in voor een gesprek over data, digitale projecten en een goede bal op de baan.",
  },
  "contact.linkedin": {
    en: "LinkedIn",
    nl: "LinkedIn",
  },
  "contact.instagram": {
    en: "Instagram @tennis.amateur",
    nl: "Instagram @tennis.amateur",
  },
  "contact.whatsapp": {
    en: "WhatsApp",
    nl: "WhatsApp",
  },

  // ---- WhatsApp button (the phone number is in assets/js/whatsapp.js) ----
  "whatsapp.label": {
    en: "Chat with me on WhatsApp",
    nl: "Chat met mij via WhatsApp",
  },
  "whatsapp.message": {
    en: "Hi Jonathan, I found your website and I would like to get in touch.",
    nl: "Hoi Jonathan, ik kwam via je website en wil graag contact opnemen.",
  },

  // ---- Footer ----
  "footer.privacy": {
    en: "Privacy",
    nl: "Privacy",
  },
  "footer.cookies": {
    en: "Cookie settings",
    nl: "Cookie-instellingen",
  },

  // ---- Privacy page: browser tab and Google snippet ----
  "privacy.meta.title": {
    en: "Privacy policy",
    nl: "Privacybeleid",
  },
  "privacy.meta.description": {
    en: "How jonathan-gan.com handles personal data and cookies.",
    nl: "Hoe jonathan-gan.com omgaat met persoonsgegevens en cookies.",
  },

  // ---- Cookie banner ----
  "consent.title": {
    en: "Your privacy",
    nl: "Jouw privacy",
  },
  "consent.textHtml": {
    en: "I would like to use analytics to understand how this site is used, so I can improve it. Analytics stays off unless you accept. You can change your choice any time with “Cookie settings” in the footer. <a href=\"privacy.html\">Privacy policy</a>",
    nl: "Ik gebruik graag analytics om te begrijpen hoe deze site wordt gebruikt, zodat ik hem kan verbeteren. Analytics blijft uit tenzij je akkoord gaat. Je kunt je keuze altijd wijzigen via “Cookie-instellingen” onderaan de pagina. <a href=\"privacy.html\">Privacybeleid</a>",
  },
  "consent.decline": {
    en: "Decline",
    nl: "Weigeren",
  },
  "consent.accept": {
    en: "Accept",
    nl: "Accepteren",
  },
};
