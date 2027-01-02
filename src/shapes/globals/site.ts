import { z } from "astro/zod";

const words = z.string().min(1);
export const shape = z.object({
  name: words, lang: words, skip_label: words, footer_text: words,
  title_pattern: words.refine((s) => s.includes("{page}"), "{page}, where the page's own title goes"),
});
