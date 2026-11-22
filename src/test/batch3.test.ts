import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import source from "./batch3-source.json";
import { journalStories, travelEntries, reflectionEntries, tripEntries, filterEntries } from "@/data/journal";

describe("Batch 3 catalogue", () => {
  for (const post of source.posts) {
    it(`preserves complete proofread writing and original photos for ${post.slug}`, () => {
      const entry = travelEntries.find(e => e.slug === post.slug);
      if (!entry) throw new Error(`Missing ${post.slug}`);
      expect(createHash("sha256").update(entry.text).digest("hex")).toBe(post.textHash);
      expect(entry.blocks.flatMap(b => b.images ?? [])).toHaveLength(post.photoCount);
      expect(entry.photoCount).toBe(post.photoCount);
    });
  }
  it("keeps six Berlin entries individual and in original journey order", () => {
    const entry = travelEntries.find(e => e.slug === "day-77-berlin");
    if (!entry) throw new Error("Missing Berlin arrival");
    expect(tripEntries(entry).map(e => e.slug)).toEqual(["day-77-berlin", "day-78-training-begins", "day-79-white-trash", "day-80-underground", "day-81-veltins", "day-82-back-to-the-uk"]);
  });
  it("retains both reflections in their separate collection and old story lookup", () => {
    expect(reflectionEntries.map(e => e.slug)).toEqual(["2019-reflection", "2018-reflection"]);
    expect(journalStories.filter(e => e.kind === "reflection")).toHaveLength(2);
  });
  it("excludes reflections from all travel timeline and browsing results", () => {
    expect(travelEntries.some(e => e.kind === "reflection")).toBe(false);
    expect(filterEntries(travelEntries, "2019 Reflection")).toHaveLength(0);
    expect(filterEntries(travelEntries, "2018 Reflection")).toHaveLength(0);
  });
  it("retains the original UK activity story URL and photographs", () => {
    const entry = journalStories.find(e => e.slug === "why-do-i-do-these-things");
    expect(entry?.path).toBe("/blog/why-do-i-do-these-things");
    expect(entry?.photoCount).toBe(7);
  });
  it("retains all ten concert and glamping photographs in source order", () => {
    const entry = journalStories.find(e => e.slug === "concerts-and-glamping");
    expect(entry?.photoCount).toBe(10);
    expect(entry?.blocks.filter(b => b.type === "gallery").map(b => b.images?.length)).toEqual([3, 3, 4]);
  });
});