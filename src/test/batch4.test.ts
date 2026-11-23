import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import source from "./batch4-source.json";
import { filterEntries, travelEntries, journalStories, storySections } from "@/data/journal";

describe("Batch 4 original adventures and uploaded photographs", () => {
  for (const post of source.posts) {
    it(`preserves the complete typo-checked source and photos for ${post.slug}`, () => {
      const entry = travelEntries.find(e => e.slug === post.slug);
      if (!entry) throw new Error(`Missing original story: ${post.slug}`);
      expect(createHash("sha256").update(entry.text).digest("hex")).toBe(post.textHash);
      expect(entry.photoCount).toBe(post.photoCount);
      expect(entry.blocks.flatMap(b => b.images ?? [])).toHaveLength(post.photoCount);
      expect(entry.path).toBe(`/blog/${post.slug}`);
    });
  }
  it("includes Forest of Dean in the travel collection", () => {
    expect(filterEntries(travelEntries, "Forest of Dean").map(e => e.slug)).toContain("day-93-forest-of-dean");
  });
  it("includes Zip World in the travel collection", () => {
    expect(filterEntries(travelEntries, "Zip World").map(e => e.slug)).toContain("north-wales-and-zip-world");
  });
  it("adds exactly nine uploaded photographs in the supplied order", () => {
    const entry = journalStories.find(e => e.slug === "first-stop-south-africa-to-zimbabwe");
    expect(entry?.photoCount).toBe(9);
    expect(entry?.blocks.flatMap(b => b.images ?? [])).toEqual(source.uploads.map(p => p.url));
    expect(source.uploads.map(p => p.filename)).toEqual([
      "20180908_083842.jpg", "20180908_083921.jpg", "20180908_142055.jpg",
      "20180908_163026.jpg", "20180908_163636.jpg", "20180908_163747.jpg",
      "20180908_163934-1.JPG", "20180908_171206.JPG", "20180908_174642.jpg",
    ]);
  });
  it("does not change the existing South Africa and Zimbabwe writing", () => {
    const entry = journalStories.find(e => e.slug === "first-stop-south-africa-to-zimbabwe");
    if (!entry) throw new Error("Missing South Africa & Zimbabwe");
    expect(createHash("sha256").update(entry.text).digest("hex")).toBe(source.southAfricaTextHash);
    expect(storySections(entry).filter(section => section.photo)).toHaveLength(1);
    expect(entry.cover).toBe(source.uploads[7]?.url);
  });
});