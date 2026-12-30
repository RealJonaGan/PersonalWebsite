/* ==========================================================================
   WHATSAPP BUTTON (assets/js/whatsapp.js)
   A round green button at the bottom right of every screen, plus the
   "WhatsApp" button in the Contact section. Both open a WhatsApp chat with
   you, with a short opening message already typed (in the visitor's language).

   Set your number below. Until it is set, the WhatsApp buttons stay hidden,
   so visitors never see a button that does not work.

   The opening message is in assets/js/translations.js ("whatsapp.message").
   A button can have its own message: data-whatsapp="key.of.the.message"
   (the booking buttons on tennis-analysis.html do this).
   Clicks are counted in Google Analytics as social_click "whatsapp"
   (only for visitors who accepted cookies), see assets/js/consent.js.
   ========================================================================== */
(function () {

  /* ------------------------------------------------------------------------
     SETTINGS
     Your mobile number in international format, digits only:
     "31612345678" is best; a Dutch "0612345678" also works (it is turned into 316...).
     ------------------------------------------------------------------------ */
  const WHATSAPP_NUMBER = "0614589090";


  /* ------------------------------------------------------------------------
     LINKS
     ------------------------------------------------------------------------ */
  const buttons = document.querySelectorAll("[data-whatsapp]");
  // Digits only. A Dutch number written as 06... becomes 316... (what WhatsApp needs)
  const number = WHATSAPP_NUMBER
    .replace(/\D/g, "")
    .replace(/^00/, "")
    .replace(/^0/, "31");

  if (!number) {
    console.info("WhatsApp buttons are hidden: set WHATSAPP_NUMBER in assets/js/whatsapp.js");
    return;
  }

  function updateLinks() {
    buttons.forEach((button) => {
      const message = encodeURIComponent(window.i18n.t(button.dataset.whatsapp || "whatsapp.message"));
      button.href = `https://wa.me/${number}?text=${message}`;
      button.hidden = false;
    });
  }

  updateLinks();
  window.i18n.onChange(updateLinks);   // opening message follows the language

})();
