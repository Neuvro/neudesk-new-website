// @ts-check
import { defineConfig } from "astro/config";
import neudesk from "@neudesk-app/astro";
import redirects from "@neudesk-app/redirects/astro";
import securityHeaders from "@neudesk-app/headers/astro";
import shareImages from "@neudesk-app/share-images/astro";
import tokens from "./integrations/tokens.mjs";

export default defineConfig({
  site: "https://www.example.com", // the live address: change it here, in public/robots.txt and in public/llms.txt
  output: "static",
  trailingSlash: "always",
  build: { format: "directory", inlineStylesheets: "never" },
  // No script or style goes into a page: the security headers refuse one written there.
  vite: { build: { assetsInlineLimit: 0 } },
  // tokens() first, so the styles have their values. securityHeaders() last, so the headers cover what the others wrote.
  integrations: [tokens(), neudesk(), shareImages(), redirects(), securityHeaders()],
});
