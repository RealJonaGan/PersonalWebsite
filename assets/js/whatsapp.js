/* ==========================================================================
   WHATSAPP BUTTON (assets/js/whatsapp.js)
   A round green button at the bottom right of every screen, plus the
   "WhatsApp" button in the Contact section. Both open a WhatsApp chat with
   you, with a short opening message already typed (in the visitor's language).

   Set your number below. Until it is set, the WhatsApp buttons stay hidden,
   so visitors never see a button that does not work.

   The opening message is in assets/js/translations.js ("whatsapp.message").
   Clicks are counted in Google Analytics as social_click "whatsapp"
   (only for visitors who accepted cookies), see assets/js/consent.js.
   ========================================================================== */
(function () {

  /* ------------------------------------------------------------------------
     SETTINGS
     Your mobile number in international format, digits only:
     no +, no spaces, no leading 0. Example: 06 12 34 56 78 becomes "31612345678".
     ------------------------------------------------------------------------ */
  const WHATSAPP_NUMBER = "0614589090";


  /* ------------------------------------------------------------------------
     LINKS
     ------------------------------------------------------------------------ */
  const buttons = document.querySelectorAll("[data-whatsapp]");
  const number = WHATSAPP_NUMBER.replace(/\D/g, "");

  if (!number) {
    console.info("WhatsApp buttons are hidden: set WHATSAPP_NUMBER in assets/js/whatsapp.js");
    return;
  }

  function updateLinks() {
    const message = encodeURIComponent(window.i18n.t("whatsapp.message"));
    buttons.forEach((button) => {
      button.href = `https://wa.me/${number}?text=${message}`;
      button.hidden = false;
    });
  }

  updateLinks();
  window.i18n.onChange(updateLinks);   // opening message follows the language

})();
