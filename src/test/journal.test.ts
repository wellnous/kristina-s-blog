import { describe, expect, it } from "vitest";
import { filterEntries, journal, travelEntries, recoveryEntries } from "@/data/journal";
describe("Original journal", () => {
  it("retains all 25 travel entries", () => { expect(travelEntries).toHaveLength(25); });
  it("retains all 18 ACL entries", () => { expect(recoveryEntries).toHaveLength(18); });
  it("keeps all 434 original photographs", () => { expect(journal.reduce((sum,e)=>sum+e.photoCount,0)).toBe(434); });
  it("finds Kerala by country", () => { expect(filterEntries(travelEntries,"India").some(e=>e.slug==="kerala-india")).toBe(true); });
  it("finds Kerala by visited town", () => { expect(filterEntries(travelEntries,"Munnar").some(e=>e.slug==="kerala-india")).toBe(true); });
  it("limits results to selected country region and publication year", () => { expect(filterEntries(travelEntries,"", "Africa", "2018").map(e=>e.slug)).toEqual(["kruger-south-africa","livingstone-and-the-zambian-side-of-victoria-falls","botswana-and-chobe-national-park","victoria-falls-and-the-zambezi-river","first-stop-south-africa-to-zimbabwe"]); });
  it("does not add a country without a visited destination", () => { expect(filterEntries(travelEntries,"Japan")).toHaveLength(0); });
});