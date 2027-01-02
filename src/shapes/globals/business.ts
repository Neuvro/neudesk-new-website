import { z } from "astro/zod";

export const shape = z.object({ phone: z.string(), email: z.string() });
