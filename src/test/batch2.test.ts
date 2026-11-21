import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import source from "./batch2-source.json";
import { travelEntries, tripEntries, filterEntries, storySections } from "@/data/journal";

const hash = (text: string) => createHash("sha256").update(text).digest("hex");

describe("Batch 2 original travel stories", () => {
  it("keeps all five Iceland posts individual and in trip order", () => {
    const entry = travelEntries.find(e => e.slug === "day-113-iceland");
    expect(entry).toBeDefined();
    if (!entry) throw new Error("Missing Iceland arrival story");
    expect(tripEntries(entry).map(e => e.slug)).toEqual(["day-113-iceland", "day-114-wheres-the-puffin", "day-115-blue-lagoon", "day-116-snorkling-at-silfra", "day-117-geysir-and-gulfoss"]);
  });
  it("keeps all six Rome posts individual and in trip order", () => {
    const entry = travelEntries.find(e => e.slug === "day-40-rome-part-one");
    expect(entry).toBeDefined();
    if (!entry) throw new Error("Missing Rome arrival story");
    expect(tripEntries(entry).map(e => e.slug)).toEqual(["day-40-rome-part-one", "day-41-vatican-city", "day-42-stadio-olympico", "day-43-ad-hoc-rome", "day-44-imperial-rome", "day-45-homeward-bound"]);
  });
  for (const post of source.posts) {
    it(`preserves complete proofread writing and original photo count for ${post.slug}`, () => {
      const entry = travelEntries.find(e => e.slug === post.slug);
      expect(entry).toBeDefined();
      if (!entry) throw new Error(`Missing ${post.slug}`);
      expect(hash(entry.text)).toBe(post.textHash);
      expect(entry.blocks.flatMap(block => block.images ?? [])).toHaveLength(post.photoCount);
      expect(entry.photoCount).toBe(post.photoCount);
    });
  }
  it("retains the full four Bulgaria stories in their original order", () => {
    const entry = travelEntries.find(e => e.slug === "bulgaria");
    if (!entry) throw new Error("Missing Bulgaria story");
    expect(hash(entry.text)).toBe(source.bulgaria.textHash);
    expect(entry.blocks.filter(b => b.html?.startsWith("<h2>")).map(b => b.html)).toEqual(["<h2>Bulgaria</h2>", "<h2>So... Skiing</h2>", "<h2>Day 2 of Skiing</h2>", "<h2>Last day of Skiing</h2>"]);
    for (const alias of entry.aliases ?? []) {
      expect(storySections(entry).some(s => s.id === alias.anchor)).toBe(true);
    }
  });
  it("finds Iceland by attraction and Rome by city", () => {
    expect(filterEntries(travelEntries, "Silfra").some(e => e.slug === "day-116-snorkling-at-silfra")).toBe(true);
    expect(filterEntries(travelEntries, "Rome").filter(e => e.series === "rome-2015")).toHaveLength(6);
  });
});