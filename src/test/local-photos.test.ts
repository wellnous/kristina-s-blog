import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const catalogue = readFileSync(join(process.cwd(), "src/data/journal.json"), "utf8");

describe("journal photos live in the project", () => {
  it("references no externally hosted photos", () => {
    expect(catalogue).not.toContain("/__l5e/");
  });

  it("has a file on disk for every photo a story uses", () => {
    const paths = [...new Set(catalogue.match(/\/journal\/[A-Za-z0-9._-]+/g) ?? [])];
    expect(paths.length).toBe(675);
    expect(paths.filter((path) => !existsSync(join(process.cwd(), "public", path)))).toEqual([]);
  });
});
