import { z } from "zod";
import {
  LABS,
  OFFICIAL_BIS_URL,
  PRODUCTS,
  type Lab,
  type Product,
  type Standard,
} from "@/data/bis";

// Translates backend records into the shapes the screens already use. Missing compliance
// details are never guessed: they come from the sample record with the same product ID, or
// are shown as not available.

const idSchema = z.union([z.string(), z.number()]).transform(String);
const text = z.string().nullish();

export const apiProductSchema = z.object({
  id: idSchema,
  product_name: z.string(),
  category_id: z.string(),
  description: text,
  standard_id: idSchema.nullish(),
  is_number: text,
  standard_title: text,
  certification_applicability: text,
  standard_status: text,
});
export type ApiProduct = z.infer<typeof apiProductSchema>;

export const apiStandardSchema = z.object({
  id: idSchema,
  is_number: text,
  standard_title: text,
  description: text,
  applies_to: text,
  standard_status: text,
  certification_applicability: text,
  source_url: text,
  last_verified_at: text,
  product_id: idSchema.nullish(),
});
export type ApiStandard = z.infer<typeof apiStandardSchema>;

export const apiLabSchema = z.object({
  id: idSchema,
  laboratory_name: z.string(),
  address: text,
  city: text,
  state: text,
  contact_information: text,
  testing_capabilities: z.array(z.string()).nullish(),
  recognition_status: text,
  source_url: text,
  categories: z.array(z.object({ category_id: z.string() })).nullish(),
});
export type ApiLab = z.infer<typeof apiLabSchema>;

export const NOT_AVAILABLE = "Not available";
const NOT_VERIFIED = "Not verified (demo record)";
const REFERENCE_LABEL = "Bureau of Indian Standards (bis.gov.in)";

function standardFor(p: ApiProduct, standards: ApiStandard[]): ApiStandard | undefined {
  return (
    standards.find((s) => s.product_id === p.id) ??
    (p.standard_id ? standards.find((s) => s.id === p.standard_id) : undefined)
  );
}

function toStandard(p: ApiProduct, s: ApiStandard | undefined): Standard {
  return {
    number: p.is_number || s?.is_number || NOT_AVAILABLE,
    title: p.standard_title || s?.standard_title || NOT_AVAILABLE,
    description: s?.description || NOT_AVAILABLE,
    appliesTo: s?.applies_to || NOT_AVAILABLE,
    status: p.standard_status || s?.standard_status || NOT_VERIFIED,
    lastUpdated: s?.last_verified_at || NOT_VERIFIED,
    referenceUrl: s?.source_url || OFFICIAL_BIS_URL,
    referenceLabel: REFERENCE_LABEL,
    verified: false,
  };
}

/**
 * Backend products first, each completed with the sample record of the same ID (tests, aliases
 * and the certification block). Sample products the backend does not have stay visible and
 * are flagged `sampleOnly`.
 */
export function toProducts(
  apiProducts: ApiProduct[],
  apiStandards: ApiStandard[],
  sample: Product[] = PRODUCTS,
): Product[] {
  const sampleById = new Map(sample.map((p) => [p.id, p]));
  const fromBackend = apiProducts.map((p): Product => {
    const match = sampleById.get(p.id);
    const s = standardFor(p, apiStandards);
    return {
      id: p.id,
      name: p.product_name,
      categoryId: p.category_id,
      aliases: match?.aliases ?? [],
      summary: p.description || match?.summary || "",
      standard: toStandard(p, s),
      certification: match?.certification ?? {
        indicative: "Not specified",
        scheme: NOT_AVAILABLE,
        note:
          p.certification_applicability ||
          s?.certification_applicability ||
          "No certification information is available for this record. Confirm with BIS.",
      },
      tests: match?.tests ?? [],
    };
  });
  const backendIds = new Set(fromBackend.map((p) => p.id));
  const sampleOnly = sample
    .filter((p) => !backendIds.has(p.id))
    .map((p): Product => ({ ...p, sampleOnly: true }));
  return [...fromBackend, ...sampleOnly];
}

export function toLab(l: ApiLab): Lab {
  return {
    id: l.id,
    name: l.laboratory_name,
    city: l.city ?? "",
    state: l.state ?? "",
    address: l.address || NOT_AVAILABLE,
    contact: l.contact_information || null,
    categoryIds: (l.categories ?? []).map((c) => c.category_id),
    capabilities: l.testing_capabilities ?? [],
    recognition: l.recognition_status || LABS[0]?.recognition || NOT_VERIFIED,
    referenceUrl: l.source_url || OFFICIAL_BIS_URL,
  };
}
