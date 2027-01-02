import { consentBanner } from "@neudesk-app/astro/parts";

consentBanner(document.querySelector<HTMLElement>("[data-consent]"), { format: 2 });
