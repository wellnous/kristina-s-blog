import entries from "./journal.json";

export type JournalEntry = (typeof entries)[number];
export const journal = entries;
export const travelEntries = journal.filter(entry => entry.category === "travel");
export const recoveryEntries = journal.filter(entry => entry.category === "acl");
export const regions = ["All places", "Europe", "Asia", "Africa", "Americas"];
export function filterEntries(items: JournalEntry[], query = "", region = "All places", year = "All years") {
  const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  return items.filter(entry => (region === "All places" || entry.region === region) && (year === "All years" || entry.year === year) && words.every(word => `${entry.title} ${entry.country} ${entry.places} ${entry.text}`.toLocaleLowerCase().includes(word)));
}
export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(date));
}
export function journalHead(title: string, description: string) {
  return { meta: [{title: `${title} — Kristina's Blog`}, {name: "description", content: description}, {property: "og:title", content: `${title} — Kristina's Blog`}, {property: "og:description", content: description}, {property: "og:type", content: "website"}, {name: "twitter:card", content: "summary_large_image"}] };
}
