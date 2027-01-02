import { z } from "astro/zod";

const words = z.string().min(1);
export const shape = z.object({ privacy_label: words, cookies_label: words });
