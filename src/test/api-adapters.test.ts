import { describe, expect, it } from "vitest";
import { PRODUCTS } from "@/data/bis";
import { unwrapList } from "@/lib/api";
import {
  apiLabSchema,
  apiProductSchema,
  apiStandardSchema,
  toLab,
  toProducts,
} from "@/lib/api-adapters";

const standard = apiStandardSchema.parse({
  id: 11,
  is_number: "IS 13252 (Part 1)",
  standard_title: "Information technology equipment: Safety: General requirements",
  description: "Covers safety requirements for information technology equipment.",
  applies_to: "Adaptors and chargers used with IT and communication equipment.",
  standard_status: "Not verified (demo record)",
  certification_applicability: "Mandatory – indicative only.",
  source_url: "https://www.bis.gov.in/",
  last_verified_at: "Not verified (demo record)",
  product_id: "power-adaptors",
  product_name: "Power Adaptors",
  category_id: "electronics",
  category_name: "Electronics",
});

const knownProduct = apiProductSchema.parse({
  id: "power-adaptors",
  product_name: "Power Adaptors",
  category_id: "electronics",
  description: "Backend description of adaptors.",
  category_name: "Electronics",
  standard_id: 11,
  is_number: "IS 13252 (Part 1)",
  standard_title: "Information technology equipment: Safety: General requirements",
  certification_applicability: "Voluntary – deliberately different from the sample.",
  standard_status: "Not verified (demo record)",
});

const unknownProduct = apiProductSchema.parse({
  id: "water-heaters",
  product_name: "Water Heaters",
  category_id: "electrical",
  description: "Storage water heaters.",
  standard_id: 99,
  is_number: "IS 0000",
  standard_title: "Placeholder title",
  certification_applicability: "Mandatory – indicative only.",
  standard_status: "Not verified (demo record)",
});

describe("backend response wrapper", () => {
  it("takes the list out of { success, data, meta }", () => {
    expect(unwrapList({ success: true, data: [1, 2], meta: {} })).toEqual([1, 2]);
  });
  it("rejects a response the backend marks as failed", () => {
    expect(() => unwrapList({ success: false, data: [] })).toThrow();
  });
});

describe("backend products", () => {
  const sample = PRODUCTS.find((p) => p.id === "power-adaptors")!;
  const products = toProducts([knownProduct, unknownProduct], [standard]);
  const known = products.find((p) => p.id === "power-adaptors")!;
  const unknown = products.find((p) => p.id === "water-heaters")!;

  it("maps backend fields and joins the standard by product ID", () => {
    expect(known.name).toBe("Power Adaptors");
    expect(known.categoryId).toBe("electronics");
    expect(known.summary).toBe("Backend description of adaptors.");
    expect(known.standard.number).toBe("IS 13252 (Part 1)");
    expect(known.standard.appliesTo).toBe(standard.applies_to);
    expect(known.standard.referenceUrl).toBe("https://www.bis.gov.in/");
    expect(known.standard.verified).toBe(false);
  });

  it("keeps sample tests, aliases and certification for a product in the sample data", () => {
    expect(known.tests).toEqual(sample.tests);
    expect(known.aliases).toEqual(sample.aliases);
    expect(known.certification).toEqual(sample.certification);
  });

  it("never infers compliance details for a product missing from the sample data", () => {
    expect(unknown.tests).toEqual([]);
    expect(unknown.aliases).toEqual([]);
    expect(unknown.certification.scheme).toBe("Not available");
    expect(unknown.certification.indicative).toBe("Not specified");
  });

  it("keeps sample-only products visible and flags them as sample data", () => {
    const sampleOnly = products.filter((p) => p.sampleOnly);
    expect(sampleOnly).toHaveLength(PRODUCTS.length - 1);
    expect(known.sampleOnly).toBeUndefined();
    expect(unknown.sampleOnly).toBeUndefined();
  });
});

describe("backend laboratories", () => {
  it("maps a laboratory record to the shape the screens use", () => {
    const lab = toLab(
      apiLabSchema.parse({
        id: 1,
        laboratory_name: "Demo Lab 01: Electrical Safety Testing",
        address: "Sample address (placeholder)",
        city: "New Delhi",
        state: "Delhi",
        contact_information: null,
        testing_capabilities: ["Electrical safety", "Fan performance testing"],
        recognition_status: "DEMO RECORD – not a BIS-recognised laboratory listing.",
        source_url: "https://www.bis.gov.in/",
        last_verified_at: "Not verified (demo record)",
        categories: [
          { category_id: "electrical", category_name: "Electrical Appliances" },
          { category_id: "electronics", category_name: "Electronics" },
        ],
      }),
    );
    expect(lab).toEqual({
      id: "1",
      name: "Demo Lab 01: Electrical Safety Testing",
      city: "New Delhi",
      state: "Delhi",
      address: "Sample address (placeholder)",
      contact: null,
      categoryIds: ["electrical", "electronics"],
      capabilities: ["Electrical safety", "Fan performance testing"],
      recognition: "DEMO RECORD – not a BIS-recognised laboratory listing.",
      referenceUrl: "https://www.bis.gov.in/",
    });
  });
});
