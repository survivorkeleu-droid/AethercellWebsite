(() => {
  "use strict";

  const VERSION = "2026-08-01.1";
  const ACKNOWLEDGEMENT_KEY = `acq.aiDisclosure.acknowledged.${VERSION}`;

  function element(tag, attributes = {}, text = "") {
    const node = document.createElement(tag);
    for (const [name, value] of Object.entries(attributes)) {
      if (name === "class") node.className = value;
      else node.setAttribute(name, value);
    }
    if (text) node.textContent = text;
    return node;
  }

  function ensureMounted() {
    let badge = document.querySelector("[data-acq-ai-badge]");
    let dialog = document.querySelector("[data-acq-ai-dialog]");
    if (badge && dialog) return { badge, dialog };

    badge = element("button", {
      type: "button",
      class: "acq-ai-badge",
      "data-acq-ai-badge": "",
      "aria-haspopup": "dialog",
      "aria-controls": "acq-ai-transparency-dialog"
    }, "KI-Info");
    dialog = element("dialog", {
      id: "acq-ai-transparency-dialog",
      class: "acq-ai-dialog",
      "data-acq-ai-dialog": "",
      "aria-labelledby": "acq-ai-dialog-title"
    });
    const body = element("div", { class: "acq-ai-dialog__body" });
    body.append(
      element("h2", { id: "acq-ai-dialog-title" }, "Hinweis zu KI-Systemen"),
      element("p", {}, "ACQ befindet sich in Entwicklung. Direkte KI-gestützte Interaktionen müssen als solche erkennbar sein; ein solcher Produktdialog wird auf dieser Website nicht behauptet."),
      element("p", {}, "Kanon, Grafikfreigabe, Veröffentlichung und Production bleiben menschlich kontrollierte Entscheidungen.")
    );
    const actions = element("div", { class: "acq-ai-dialog__actions" });
    const acknowledge = element("button", { type: "button", "data-acq-ai-continue": "" }, "Verstanden");
    const details = element("a", { href: "/ki-transparenz/", "data-acq-ai-details": "" }, "Mehr zur KI-Transparenz");
    const close = element("button", { type: "button", "data-acq-ai-close": "" }, "Schließen");
    actions.append(acknowledge, details, close);
    body.append(actions);
    dialog.append(body);
    document.body.append(dialog, badge);

    const open = () => {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    };
    const dismiss = () => {
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    };
    badge.addEventListener("click", open);
    close.addEventListener("click", dismiss);
    acknowledge.addEventListener("click", () => {
      sessionStorage.setItem(ACKNOWLEDGEMENT_KEY, "true");
      dismiss();
      dialog.dispatchEvent(new CustomEvent("acq:ai-disclosure-accepted"));
    });
    dialog.addEventListener("cancel", () => badge.focus());
    return { badge, dialog, open };
  }

  async function beforeAIInteraction() {
    const mounted = ensureMounted();
    if (sessionStorage.getItem(ACKNOWLEDGEMENT_KEY) === "true") return true;
    return new Promise((resolve) => {
      const accepted = () => {
        mounted.dialog.removeEventListener("acq:ai-disclosure-accepted", accepted);
        resolve(true);
      };
      mounted.dialog.addEventListener("acq:ai-disclosure-accepted", accepted);
      mounted.open();
    });
  }

  function mount() {
    ensureMounted();
    document.documentElement.dataset.acqAiTransparencyVersion = VERSION;
  }

  window.ACQAITransparency = Object.freeze({ version: VERSION, mount, beforeAIInteraction });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
