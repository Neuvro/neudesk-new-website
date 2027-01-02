import { unmarked } from "@neudesk-app/astro/runtime";

export type Day = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";
export interface Business {
  phone?: string; email?: string; hours?: Record<Day, string>; hours_note?: string;
  address?: string | { street?: string; city?: string; region?: string; postcode?: string; country?: string };
}
const DAYS: Day[] = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
const NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const spans = (text: string) => text.split(",").map(s => s.trim()).filter(Boolean).map(s => { const [from = "", to = ""] = s.split("-").map(t => t.trim()); return { from, to }; });

/** A phone as a link: `tel:+12125550100`. "+44 (0)20" loses its (0), which nobody dials after a country code. An extension waits two seconds, then dials. */
export function telHref(phone: string): string {
  const [number = "", ext] = unmarked(phone).split(/x|ext\.?/i);
  return `tel:${number.replace(/^(\s*\+.*?)\(0\)/, "$1").replace(/[^\d+]/g, "")}${ext ? `,${ext.replace(/\D/g, "")}` : ""}`;
}

/** The week as lines, days with the same hours together: `{ day: "mon", days: "Monday to Thursday", hours: "9:00 AM to 5:00 PM" }`. */
export function hoursLines(hours: Record<Day, string>, lang: string, words: { closed: string; allDay: string; to: string }) {
  const day = (i: number) => new Intl.DateTimeFormat(lang, { weekday: "long", timeZone: "UTC" }).format(Date.UTC(2024, 0, 1 + i));
  const time = (t: string) => new Intl.DateTimeFormat(lang, { hour: "numeric", minute: "2-digit", timeZone: "UTC" }).format(Date.UTC(2024, 0, 1, Number(t.slice(0, 2)), Number(t.slice(3))));
  const closed = unmarked(words.closed), allDay = unmarked(words.allDay), to = unmarked(words.to);
  const said = (text: string) => !text.trim() ? closed : text === "00:00-24:00" ? allDay : spans(text).map(s => `${time(s.from)} ${to} ${time(s.to)}`).join(", ");
  const lines: { first: number; last: number; hours: string }[] = [];
  DAYS.forEach((d, i) => {
    const text = said(hours[d]), before = lines.at(-1);
    if (before?.hours === text) before.last = i; else lines.push({ first: i, last: i, hours: text });
  });
  return lines.map(l => ({ day: DAYS[l.first]!, days: l.first === l.last ? day(l.first) : `${day(l.first)} ${to} ${day(l.last)}`, hours: l.hours }));
}

/** The structured data search engines read. `type` is the closest of schema.org's kinds of LocalBusiness. */
export function businessLd(b: Business, o: { name: string; url: string; type?: string }) {
  const a = b.address, open = DAYS.flatMap((d, i) => spans(b.hours?.[d] ?? "").map(s => ({
    "@type": "OpeningHoursSpecification", dayOfWeek: `https://schema.org/${NAMES[i]}`, opens: s.from, closes: s.to === "24:00" ? "23:59" : s.to,
  })));
  return {
    "@context": "https://schema.org", "@type": o.type ?? "LocalBusiness", name: o.name, url: o.url,
    ...(b.phone ? { telephone: b.phone } : {}), ...(b.email ? { email: b.email } : {}),
    ...(typeof a === "string" ? (a.trim() ? { address: a } : {}) : a && Object.values(a).some(Boolean) ? { address: {
      "@type": "PostalAddress", ...(a.street ? { streetAddress: a.street } : {}), ...(a.city ? { addressLocality: a.city } : {}),
      ...(a.region ? { addressRegion: a.region } : {}), ...(a.postcode ? { postalCode: a.postcode } : {}), ...(a.country ? { addressCountry: a.country } : {}),
    } } : {}),
    ...(open.length ? { openingHoursSpecification: open } : {}),
  };
}
