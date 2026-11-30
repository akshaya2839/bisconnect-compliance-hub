import { createFileRoute } from "@tanstack/react-router";
import { fallback, zodValidator } from "@tanstack/zod-adapter";
import { GitCompareArrows } from "lucide-react";
import { z } from "zod";
import { container, EmptyState, PageHeader } from "@/components/page-header";
import { ProductPicker } from "@/components/product-picker";
import { categoryName, type Product } from "@/data/bis";
import { findProduct, useBisData } from "@/lib/bis-queries";
import { pageHead } from "@/lib/seo";

const schema = z.object({
  a: fallback(z.string(), "").default(""),
  b: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/compare")({
  validateSearch: zodValidator(schema),
  head: () => pageHead("Product Comparison", "Compare the standards and testing needs of two products side by side."),
  component: ComparePage,
});

const ROWS: { label: string; value: (p: Product) => string }[] = [
  { label: "Category", value: (p) => categoryName(p.categoryId) },
  { label: "Indian Standard", value: (p) => p.standard.number },
  { label: "Standard title", value: (p) => p.standard.title },
  { label: "Certification (indicative)", value: (p) => `${p.certification.indicative}. ${p.certification.scheme}` },
  { label: "Tests", value: (p) => p.tests.map((t) => t.type).join("; ") || "No tests available" },
  { label: "Status", value: (p) => p.standard.status },
];

function ComparePage() {
  const { a, b } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { products } = useBisData();
  const pa = findProduct(products, a);
  const pb = findProduct(products, b);

  return (
    <>
      <PageHeader icon={GitCompareArrows} title="Product Comparison" description="Pick two sample products to compare them side by side." />
      <div className={`${container} space-y-6 py-8`}>
        <div className="grid gap-4 sm:grid-cols-2 lg:max-w-3xl">
          <ProductPicker id="compare-a" label="First product" value={pa?.id ?? ""} onChange={(v) => void navigate({ to: "/compare", search: { a: v, b } })} />
          <ProductPicker id="compare-b" label="Second product" value={pb?.id ?? ""} onChange={(v) => void navigate({ to: "/compare", search: { a, b: v } })} />
        </div>
        {pa && pb ? (
          <div className="overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-primary text-primary-foreground">
                <tr>
                  <th className="p-4 font-semibold">Demo data</th>
                  <th className="p-4 font-semibold">{pa.name}{pa.sampleOnly ? " (sample data)" : ""}</th>
                  <th className="p-4 font-semibold">{pb.name}{pb.sampleOnly ? " (sample data)" : ""}</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.label} className="border-t border-border align-top">
                    <th className="p-4 font-medium">{r.label}</th>
                    <td className="p-4 text-muted-foreground">{r.value(pa)}</td>
                    <td className="p-4 text-muted-foreground">{r.value(pb)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState icon={GitCompareArrows} title="Choose two products to compare">
            <p>Select a first and a second product above to see their standards, certification and tests together.</p>
          </EmptyState>
        )}
      </div>
    </>
  );
}
