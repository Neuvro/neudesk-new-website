import { z } from "astro/zod";

const words = z.string().min(1);
const link = z.object({ label: words, href: z.string().regex(/^(\/(?!\/)|https:\/\/|mailto:|tel:)/, "an address on this site, an https one, an email address (mailto:) or a phone number (tel:)") }).strict();
export const shape = z.object({ label: words, open_label: words, close_label: words, items: z.array(link).min(1).max(8) });
