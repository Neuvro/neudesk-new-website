// The site's look comes from design/tokens.json: every build makes src/styles/tokens.css from it, a CSS variable for each
// value. So a color or a size changed there, by hand or in Neudesk's Design system tab, changes everywhere it's used.
import { readFileSync, writeFileSync } from "node:fs";

const FILE = new URL("../design/tokens.json", import.meta.url);
const OUT = new URL("../src/styles/tokens.css", import.meta.url);

/** @param {Record<string, any>} t */
function css(t) {
  /** @type {string[]} */
  const lines = [];
  /** @param {string} name @param {unknown} value */
  const put = (name, value) => lines.push(`  --${name}: ${value};`);
  for (const [k, v] of Object.entries(t.color ?? {})) put(`color-${k}`, v);
  for (const [k, v] of Object.entries(t.font ?? {})) put(`font-${k}`, v);
  for (const [k, v] of Object.entries(t.text ?? {})) for (const [part, x] of Object.entries(v)) put(part === "size" ? `text-${k}` : `text-${k}--${part}`, x);
  for (const [k, v] of Object.entries(t.space ?? {})) put(`spacing-${k}`, v);
  for (const [k, v] of Object.entries(t.radius ?? {})) put(`radius-${k}`, v);
  for (const [k, v] of Object.entries(t.shadow ?? {})) put(`shadow-${k}`, v);
  for (const [k, v] of Object.entries(t.motion?.duration ?? {})) put(`dur-${k}`, `${v}ms`);
  for (const [k, v] of Object.entries(t.motion?.ease ?? {})) put(`ease-${k}`, `cubic-bezier(${v.join(", ")})`);
  return `/* Made from design/tokens.json. Change it there. */\n:root {\n${lines.join("\n")}\n}\n`;
}

/** @returns {import("astro").AstroIntegration} */
export default function tokens() {
  return {
    name: "tokens",
    hooks: {
      "astro:config:setup": ({ addWatchFile }) => {
        addWatchFile(FILE);
        writeFileSync(OUT, css(JSON.parse(readFileSync(FILE, "utf8"))));
      },
    },
  };
}
