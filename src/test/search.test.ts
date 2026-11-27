import { describe, expect, it } from "vitest";
import { completionPercent, searchProducts } from "@/lib/search";

describe("product search", () => {
  it("finds a product by an everyday name", () => {
    expect(searchProducts("helmet").map((p) => p.id)).toContain("helmets");
  });
  it("filters by category", () => {
    expect(searchProducts("", "toys").map((p) => p.id)).toEqual(["toys"]);
  });
  it("returns nothing for an unknown product", () => {
    expect(searchProducts("spaceship")).toEqual([]);
  });
});

describe("checklist completion", () => {
  it("shows the share of documents completed", () => {
    expect(completionPercent(0, 17)).toBe(0);
    expect(completionPercent(17, 17)).toBe(100);
    expect(completionPercent(1, 4)).toBe(25);
  });
});
