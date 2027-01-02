// The shape of every content file, checked by each build: a missing field or a number where words belong stops it.
// Each file in src/shapes/ is one shape: pages/home.ts for src/content/pages/home.json. A collection's file holds its
// items, so its shape says `items: true` and describes one item; one kept as a file per item says `folder: true`. Pages import the JSON itself, never these.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const shapes = import.meta.glob<{ shape: z.ZodObject; items?: boolean; folder?: boolean }>("./shapes/**/*.ts", { eager: true });

export const collections: Record<string, ReturnType<typeof defineCollection>> = Object.fromEntries(
  Object.entries(shapes).map(([file, { shape, items, folder }]) => {
    const path = file.slice("./shapes/".length, -".ts".length);
    return [path.replaceAll("/", "-"), defineCollection({
      loader: glob({ pattern: folder ? `${path}/*.json` : `${path}.json`, base: "./src/content" }),
      schema: items ? z.object({ items: z.array(shape.strict()) }).strict() : shape.strict(),
    })];
  }),
);
