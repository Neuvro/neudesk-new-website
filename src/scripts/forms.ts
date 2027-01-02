// Every form on the page: it checks each answer as the site's Worker does, sends it, and says how it went. Without this
// script the browser sends the form itself and comes back to the part of the page that says so.
import { form } from "@neudesk-app/astro/parts";
import type { FormDefinition } from "@neudesk-app/forms";
import { connectForm } from "@neudesk-app/forms/browser";

const files = Object.values(import.meta.glob<FormDefinition>("../content/forms/*.json", { eager: true, import: "default" }));

for (const el of document.querySelectorAll<HTMLFormElement>("form[data-form]")) {
  const file = files.find((f) => f.id === el.dataset["form"]);
  if (!file) continue;
  const { valid, send } = connectForm(el, file);
  const button = el.querySelector<HTMLButtonElement>("[type=submit]");
  const says = (words: string | undefined) => { if (button && words) button.textContent = words; };
  el.noValidate = true; // the form's own words answer, not the browser's
  for (const m of el.querySelectorAll<HTMLElement>("[data-form-sent], [data-form-failed]")) m.hidden = true;
  el.dataset["ready"] = ""; // from here on `hidden` decides, not the address
  form(el, {
    valid,
    send: async (data) => {
      says(el.dataset["busy"]);
      try { return await send(data); } finally { says(el.dataset["send"]); }
    },
  });
  el.addEventListener("form:sent", () => {
    if (el.dataset["page"]) { location.assign(el.dataset["page"]); return; }
    const answers = el.querySelector<HTMLElement>("[data-answers]"), sent = el.querySelector<HTMLElement>("[data-form-sent]");
    if (answers) answers.hidden = true;
    requestAnimationFrame(() => { sent?.focus({ preventScroll: true }); sent?.scrollIntoView({ block: "center" }); });
  });
}
