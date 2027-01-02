import { richProblem } from "@neudesk-app/astro/runtime";
import { z } from "astro/zod";

const words = z.string().min(1);
export const shape = z.object({ seo_title: words, seo_description: words, title: words, body: words.refine((html) => !richProblem(html), "markup the site doesn't allow") });
