import { describe, expect, it } from "vitest";
import { filterEntries, journal, travelEntries, recoveryEntries, tripEntries, storySections } from "@/data/journal";
describe("Original journal", () => {
  it("retains original adventures, all four imported batches and six Kerala chapters outside reflections", () => { expect(travelEntries).toHaveLength(69); });
  it("retains all 18 ACL entries", () => { expect(recoveryEntries).toHaveLength(18); });
  it("keeps original, imported and nine uploaded photographs", () => { expect(journal.reduce((sum,e)=>sum+e.photoCount,0)).toBe(676); });
  it("keeps all six Canada posts separate and in original trip order", () => {
    const entry=travelEntries.find(e=>e.slug==="canada-day-1");
    expect(entry).toBeDefined();
    if(!entry) return;
    expect(tripEntries(entry).map(e=>e.slug)).toEqual(["canada-day-1","canada-part-2-kananaskis-to-banff","banff-to-jasper-via-lake-louise","canada-wildlife-in-jasper","canada-part-5-jasper-back-to-banff","canada-part-6-calgary-flames"]);
  });
  it("combines Bulgaria and all three skiing days into one destination story", () => {
    const entry=travelEntries.find(e=>e.slug==="bulgaria");
    expect(entry).toBeDefined();
    if(!entry) return;
    expect(travelEntries.filter(e=>e.country==="Bulgaria")).toHaveLength(1);
    expect(entry.photoCount).toBe(3);
    expect(entry.aliases?.map(alias=>alias.slug)).toEqual(["so-skiing","day-2-of-skiing","last-day-of-skiing"]);
  });
  it("makes every original block reachable without inventing photos", () => {
    const entry=travelEntries.find(e=>e.slug==="day-45-homeward-bound");
    expect(entry).toBeDefined();
    if(!entry) return;
    expect(entry.photoCount).toBe(0);
    expect(storySections(entry)).toHaveLength(entry.blocks.length);
    expect(storySections(entry).some(section=>section.photo)).toBe(false);
  });
  it("finds Kerala by country", () => { expect(filterEntries(travelEntries,"India").filter(e=>e.series==="kerala-2019")).toHaveLength(6); });
  it("finds Kerala by visited town", () => { expect(filterEntries(travelEntries,"Munnar").some(e=>e.slug==="kerala-part-4-munnar-tea-plantations")).toBe(true); });
  it("limits results to selected country region and publication year", () => { expect(filterEntries(travelEntries,"", "Africa", "2018").map(e=>e.slug)).toEqual(["kruger-south-africa","livingstone-and-the-zambian-side-of-victoria-falls","botswana-and-chobe-national-park","victoria-falls-and-the-zambezi-river","first-stop-south-africa-to-zimbabwe"]); });
  it("does not invent Japan as a visited destination when mentioned in prose", () => { expect(travelEntries.filter(entry=>entry.country==="Japan")).toHaveLength(0); });
});