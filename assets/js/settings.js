/* ==========================================================================
   SETTINGS (assets/js/settings.js)
   Facts that are used in more than one place on the site.
   Change them here, and every page and both languages follow.

   The words around them are in assets/js/translations.js.
   ========================================================================== */

window.SETTINGS = {

  // PRICES, in whole euros. A text in translations.js shows a price with its
  // name in curly brackets, for example {tennisDataPrice}.

  // Price of the Tennis × Data service: one hour on court, we play a set and
  // record it, and the player gets the analysis report.
  // ALSO change "price" at the top of tennis-analysis.html: Google reads that one.
  tennisDataPrice: 149,

  // Price of the data analysis service: the player sends their own video and
  // gets the analysis report.
  videoAnalysisPrice: 59,

  // Your mobile number for the WhatsApp and booking buttons.
  // "0612345678" and "31612345678" both work. Leave it empty ("") to hide the
  // round WhatsApp button and the one in the Contact section; the booking
  // buttons need the number, so they do not work without it.
  whatsappNumber: "0614589090",

};
