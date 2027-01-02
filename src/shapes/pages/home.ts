import { z } from "astro/zod";

const words = z.string().min(1);
export const shape = z.object({ seo_title: words, seo_description: words, title: words, text: words, link_label: words, link: words });
