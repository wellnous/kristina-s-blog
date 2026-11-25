import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import source from "./batch2-source.json";
import { travelEntries, tripEntries, filterEntries, storySections } from "@/data/journal";

const hash = (text: string) => createHash("sha256").update(text).digest("hex");

describe("Batch 2 original travel stories", () => {
  for (const post of source.posts.filter(p => travelEntries.some(e => e.slug === p.slug))) {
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
    expect(filterEntries(travelEntries, "Silfra").some(e => e.slug === "iceland")).toBe(true);
    expect(filterEntries(travelEntries, "Rome").some(e => e.slug === "rome")).toBe(true);
  });
});