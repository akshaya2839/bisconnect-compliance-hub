import { PRODUCTS, categoryName, type Product } from "@/data/bis";

function norm(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function haystack(p: Product): string {
  return norm(
    [p.name, ...p.aliases, categoryName(p.categoryId), p.standard.number, p.standard.title].join(" "),
  );
}

/** Finds products where every typed word appears in the name, aliases, category or standard. */
export function searchProducts(
  query: string,
  categoryId = "",
  products: Product[] = PRODUCTS,
): Product[] {
  const words = norm(query).split(" ").filter(Boolean);
  return products.filter((p) => {
    if (categoryId && p.categoryId !== categoryId) return false;
    if (words.length === 0) return true;
    const text = haystack(p);
    return words.every((w) => text.includes(w) || (w.endsWith("s") && text.includes(w.slice(0, -1))));
  });
}

/** Share of checklist items completed, as a whole-number percentage. */
export function completionPercent(done: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((Math.min(done, total) / total) * 100);
}
