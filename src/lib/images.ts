// Every picture in src/assets/img, at any depth, by its path inside the folder ("home/hero.webp"), so a picture added in
// Neudesk resolves without a change to the code.
import type { ImageMetadata } from "astro";
import { unmarked } from "@neudesk-app/astro/runtime";

const files = import.meta.glob<{ default: ImageMetadata }>("../assets/img/**/*.{webp,png,jpg,jpeg,avif}", { eager: true });
const byName = new Map(Object.entries(files).map(([path, m]) => [path.replace("../assets/img/", ""), m.default]));

export const image = (file: string): ImageMetadata => {
  const found = byName.get(unmarked(file));
  if (!found) throw new Error(`Not in src/assets/img: ${unmarked(file)}`);
  return found;
};
/** The widths a picture is made at, so each screen fetches one of about its own size. None is wider than the file. */
export const WIDTHS = [480, 800, 1200, 1600, 2000];
