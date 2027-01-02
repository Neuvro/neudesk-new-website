// The site's Worker: it takes what visitors send through the site's forms and keeps it in the site's own database, keeps
// the log of cookie choices, and answers Neudesk's signed requests. Everything else is the built files, which Cloudflare
// serves by itself.
import { forms } from "@neudesk-app/forms/server";
import { siteWorker } from "@neudesk-app/worker";
import contact from "../src/content/forms/contact.json";

export default siteWorker({ features: [forms([contact])] });
