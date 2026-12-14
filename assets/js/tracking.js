/* =====================================================================
   [QH4 SLOT 7] CONFIGURAÇÃO CENTRAL DA LP (Marmoraria Real)
   ---------------------------------------------------------------------
   Tudo que muda entre clientes fica AQUI. Não precisa mexer no main.js.

   - whatsapp: números no formato 55 + DDD + número, só dígitos.
     O formulário escolhe o número pela região da obra (serra, portoAlegre,
     litoral, outra); se a região não tiver número, usa o principal.
     São 2 LPs:
       /              -> LP principal: todos os contatos em (51) 99685-7305
       /porto-alegre/ -> LP Porto Alegre e região: todos em (51) 99982-8020
                         (sobrescrito no próprio porto-alegre/index.html)
   - webhookUrl: URL do Google Apps Script (deixe "" se não tiver).
       Com webhook: envia os dados, abre obrigado.html e redireciona
       pro WhatsApp com a mensagem padrão de "acabei de preencher".
       Sem webhook: abre obrigado.html e redireciona pro WhatsApp com
       a mensagem completa montada com todos os campos.
   - conversions: rótulos de conversão se usar gtag direto (sem GTM).
   ===================================================================== */
window.QH4_CONFIG = {
  lp: "lp-marmoraria-real",
  whatsapp: {
    principal: "5551996857305",
    serra: "5551996857305",
    portoAlegre: "5551996857305",
    litoral: "5551996857305",
    outra: "5551996857305"
  },
  webhookUrl: "",
  imgBase: "assets/img/",          // a LP /porto-alegre/ usa "/assets/img/"
  obrigadoUrl: "obrigado.html",    // a LP /porto-alegre/ usa "/obrigado.html"
  defaultMsg: "Olá! Vim pelo site da Marmoraria Real e gostaria de conversar sobre um projeto.",
  thankYouMsg: "Olá, acabei de preencher o formulário no site. Aguardo mais informações.",
  redirectDelayMs: 3000,
  conversions: {
    // Ex.: "AW-123456789/AbCdEfGhIjK" (só se NÃO usar GTM)
    googleAdsLead: "",
    googleAdsWhatsapp: ""
  }
};

/* Eventos padronizados de dataLayer (iguais em todas as LPs QH4):
   whatsapp_click (wa_local) | form_start | generate_lead | thank_you_view
   Extras desta LP: material_view, guia_resultado                       */
window.dataLayer = window.dataLayer || [];
window.qh4Track = function (event, params) {
  try {
    window.dataLayer.push(Object.assign({ event: event, lp: window.QH4_CONFIG.lp }, params || {}));
    var c = window.QH4_CONFIG.conversions;
    if (typeof window.gtag === "function") {
      if (event === "generate_lead" && c.googleAdsLead) window.gtag("event", "conversion", { send_to: c.googleAdsLead });
      if (event === "whatsapp_click" && c.googleAdsWhatsapp) window.gtag("event", "conversion", { send_to: c.googleAdsWhatsapp });
    }
    if (typeof window.fbq === "function") {
      if (event === "generate_lead") window.fbq("track", "Lead");
      if (event === "whatsapp_click") window.fbq("track", "Contact");
    }
  } catch (e) {}
};
window.qh4WaUrl = function (number, msg) {
  return "https://wa.me/" + number + "?text=" + encodeURIComponent(msg);
};
