# This website
An Astro site whose words, pictures and pages people edit in Neudesk (https://neudesk.app). It works as it is: it builds, it's connected, and its form, cookie banner, share images and legal pages are in place. Build on it. Don't start over.

## What's where
| Where | What |
|---|---|
| `src/content/` | Every word and every address of a picture, as JSON. `pages/` has a file for each page, `globals/` what every page shares, `forms/` the forms |
| `src/shapes/` | What each content file must hold. A file and its shape have the same path |
| `src/pages/`, `src/components/`, `src/layouts/` | The pages, their parts, and the frame around them |
| `design/tokens.json` | Colors, type, spacing and motion. The styles read them as `var(--color-fg)`, `var(--text-body)`, `var(--spacing-edge)` |
| `src/styles/global.css`, `src/scripts/site.ts` | The site's own look and movement |
| `src/assets/img/` | Pictures. Content names one by its path in there |
| `neudesk.json` | What people may edit in Neudesk, and how |
| `worker/`, `migrations*/`, `wrangler.jsonc` | What answers the forms and keeps the cookie choices, on the owner's own Cloudflare |

## Rules that never bend
1. Every word a visitor reads is in a file of `src/content`, never in a component, layout or script. That includes alt text, labels for screen readers, page titles and what a form says.
2. A page imports its content file itself, so its words can be edited on the page.
3. `neudesk.json` stays true: a page, list, link or collection added to the site is added there in the same change.
4. Never rename or move a field, reorder a list or change an item's `id` while a change to it waits in Neudesk.
5. Never invent names, numbers, quotes or claims. A placeholder says what's missing.
6. Never loosen a security header, a policy or a check to make something work. Ask.
7. Never push to a branch that starts with `neudesk/`. Those are Neudesk's.
8. Never write a password, key or token into a file, a commit or a message.

## Building it, in order
1. **Run it:** Node 24, `npm ci`, then `npm run dev`.
2. **The look:** the colors and type in `design/tokens.json`, fonts in `src/assets/fonts` with their licenses, then `src/styles/global.css`.
3. **The pages:** for each, its content file, its shape, then its page in `src/pages`. A second item of the same kind, such as an article or a project, is a collection: one file for all of them, named in `neudesk.json`.
4. **What every page shares:** the menu, the footer, the contact details, the share image, the icon and `public/llms.txt`.
5. **The legal pages:** they're a start. The owner fills them in and has them checked.
6. **Check it:** `npm run verify`. Say what ran and what it answered. A check that couldn't run isn't one that passed.
7. **Send it:** push to a branch of your own and open a pull request into `main`. Merging it puts the site online once the owner has connected Cloudflare in Neudesk.

`npx neudesk guide` has the whole guide for the versions this site uses, after `npx neudesk login`. `npx neudesk guide --search <words>` finds a page of it.
