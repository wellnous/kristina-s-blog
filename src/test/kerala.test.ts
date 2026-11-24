import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import source from "./kerala-source.json";
import { filterEntries, travelEntries, tripEntries, storySections } from "@/data/journal";

const parts = travelEntries.filter(e => e.series === "kerala-2019");
const hash = (text: string) => createHash("sha256").update(text.replace(/\s+/g, " ").trim()).digest("hex");

describe("Kerala city series", () => {
  it("keeps six individual destinations in the agreed trip order", () => {
    const first = parts.find(e => e.seriesOrder === 1);
    if (!first) throw new Error("Missing Kochin arrival");
    expect(tripEntries(first).map(e => e.title)).toEqual([
      "Kochin", "Alleppey & Houseboat", "Athirappilly Waterfalls, Thrissur",
      "Munnar & Tea Plantations", "Thekkady & Spice Plantations", "Trivandrum & Journey Home",
    ]);
    expect(tripEntries(first).map(e => e.seriesOrder)).toEqual([1, 2, 3, 4, 5, 6]);
  });
  it("combines the outbound journey and Kochin city visit", () => {
    const first = parts.find(e => e.seriesOrder === 1);
    expect(first?.text).toContain("London to Dubai to Kochin");
    expect(first?.text).toContain("The tour of Kochin was carried out by Mr Alex");
    expect(first?.blocks).toHaveLength(5);
  });
  it("combines Trivandrum and the journey home", () => {
    const last = parts.find(e => e.seriesOrder === 6);
    expect(last?.text).toContain("Ananthavilasam Palace");
    expect(last?.text).toContain("The journey home was fairly uneventful");
    expect(last?.blocks).toHaveLength(3);
  });
  it("keeps the original Kerala link as an alias to the first part", () => {
    expect(parts.find(e => e.seriesOrder === 1)?.aliases).toEqual([{ slug: "kerala-india", anchor: "story-top" }]);
    expect(travelEntries.some(e => e.slug === "kerala-india")).toBe(false);
  });
  it("preserves the complete typo-checked writing across all six parts", () => {
    expect(hash(parts.map(e => e.text).join(" "))).toBe(source.completeTextHash);
  });
  it("retains all 71 photographs without moving them between destinations", () => {
    expect(parts.reduce((sum, e) => sum + e.photoCount, 0)).toBe(71);
    expect(parts.map(e => e.photoCount)).toEqual([4, 8, 20, 16, 18, 5]);
  });
  it("keeps the original publication date rather than inventing trip dates", () => {
    expect(parts).toHaveLength(6);
    expect(parts.every(e => e.dateISO === "2019-10-05")).toBe(true);
  });
  for (const post of source.posts) {
    it(`preserves writing, gallery order and section anchors for ${post.slug}`, () => {
      const entry = parts.find(e => e.slug === post.slug);
      if (!entry) throw new Error(`Missing ${post.slug}`);
      expect(hash(entry.text)).toBe(post.textHash);
      expect(entry.blocks.flatMap(b => b.images ?? [])).toEqual(post.images);
      expect(entry.path).toBe(`/blog/${post.slug}`);
      expect(storySections(entry)).toHaveLength(entry.blocks.length);
      expect(post.images).toContain(entry.cover);
    });
  }
  for (const [query, order] of [["Kochin", 1], ["Alleppey", 2], ["Thrissur", 3], ["Munnar", 4], ["Thekkady", 5], ["Trivandrum", 6]] as const) {
    it(`finds the individual ${query} destination`, () => {
      expect(filterEntries(travelEntries, query).filter(e => e.series === "kerala-2019").map(e => e.seriesOrder)).toContain(order);
    });
  }
});