import { describe, expect, it } from "vitest";
import { travelEntries, storySections, filterEntries } from "@/data/journal";

const trips = {
  berlin: ["day-77-berlin", "day-78-training-begins", "day-79-white-trash", "day-80-underground", "day-81-veltins", "day-82-back-to-the-uk"],
  rome: ["day-40-rome-part-one", "day-41-vatican-city", "day-42-stadio-olympico", "day-43-ad-hoc-rome", "day-44-imperial-rome", "day-45-homeward-bound"],
  iceland: ["day-113-iceland", "day-114-wheres-the-puffin", "day-115-blue-lagoon", "day-116-snorkling-at-silfra", "day-117-geysir-and-gulfoss"],
};

describe("single-place trips are one story each", () => {
  for (const [slug, days] of Object.entries(trips)) {
    it(`${slug} is one story with old day links landing on chapter headings`, () => {
      const entry = travelEntries.find(e => e.slug === slug);
      if (!entry) throw new Error(`Missing ${slug}`);
      expect(entry.series).toBeUndefined();
      expect(travelEntries.some(e => days.includes(e.slug))).toBe(false);
      expect(entry.aliases?.map(a => a.slug)).toEqual(days);
      const sections = storySections(entry);
      for (const alias of entry.aliases ?? []) {
        const s = sections.find(x => x.id === alias.anchor);
        expect(entry.blocks[s?.index ?? -1]?.html?.startsWith("<h2>")).toBe(true);
      }
    });
  }
  it("keeps every photo from the combined days", () => {
    expect(travelEntries.find(e => e.slug === "iceland")?.photoCount).toBe(27);
    expect(travelEntries.find(e => e.slug === "rome")?.photoCount).toBe(11);
    expect(travelEntries.find(e => e.slug === "berlin")?.photoCount).toBe(4);
  });
  it("still finds attractions inside combined trips", () => {
    expect(filterEntries(travelEntries, "Silfra").map(e => e.slug)).toContain("iceland");
    expect(filterEntries(travelEntries, "Colosseum").map(e => e.slug)).toContain("rome");
  });
  it("fixes the audited duplicate words", () => {
    expect(travelEntries.some(e => /\b(to to|the the|attend attend|quiet quiet)\b/.test(e.text))).toBe(false);
  });
});
