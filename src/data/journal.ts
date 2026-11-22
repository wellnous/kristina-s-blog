import entries from "./journal.json";

export type JournalEntry = (typeof entries)[number] & { series?: string; seriesOrder?: number };
export const journal = entries;
export const journalStories = journal.filter(entry => entry.category === "travel");
export const travelEntries = journalStories.filter(entry => entry.kind !== "reflection");
export const reflectionEntries = journalStories.filter(entry => entry.kind === "reflection");
export const recoveryEntries = journal.filter(entry => entry.category === "acl");
export const regions = ["All places", "Europe", "Asia", "Africa", "Americas"];
export function filterEntries(items: JournalEntry[], query = "", region = "All places", year = "All years") {
  const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  return items.filter(entry => (region === "All places" || entry.region === region) && (year === "All years" || entry.year === year) && words.every(word => `${entry.title} ${entry.country} ${entry.places} ${entry.text}`.toLocaleLowerCase().includes(word)));
}
export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(date));
}
export function storySections(entry: JournalEntry) {
  let textNumber = 0;
  let galleryNumber = 0;
  return entry.blocks.map((block, index) => {
    const photo = block.type === "images" || block.type === "gallery";
    if (photo) galleryNumber++; else textNumber++;
    const plain = (block.html ?? "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    const heading = (block.html ?? "").match(/<(?:h[2-4]|u)[^>]*>(.*?)<\/(?:h[2-4]|u)>/i)?.[1]?.replace(/<[^>]+>/g, "");
    return { id: `section-${index + 1}`, index, photo, label: photo ? `Photos${galleryNumber > 1 ? ` · ${galleryNumber}` : ""}` : heading || plain.split(" ").slice(0, 7).join(" ") || `Journal · ${textNumber}` };
  });
}
export function tripEntries(entry: JournalEntry): JournalEntry[] {
  if (!entry.series) return [];
  return travelEntries.filter(e => e.series === entry.series).sort((a, b) => (a.seriesOrder ?? 0) - (b.seriesOrder ?? 0));
}
export function journalHead(title: string, description: string) {
  return { meta: [{title: `${title} — Kristina's Blog`}, {name: "description", content: description}, {property: "og:title", content: `${title} — Kristina's Blog`}, {property: "og:description", content: description}, {property: "og:type", content: "website"}, {name: "twitter:card", content: "summary_large_image"}] };
}
