import { createFileRoute, Link } from "@tanstack/react-router";
import { fallback, zodValidator } from "@tanstack/zod-adapter";
import { BookOpen, SearchX } from "lucide-react";
import { z } from "zod";
import { OfficialLink, RecordBadge, VerifyBadge } from "@/components/badges";
import { BookmarkButton } from "@/components/bookmark-button";
import { container, EmptyState, PageHeader } from "@/components/page-header";
import { CategorySelect } from "@/components/product-picker";
import { Input } from "@/components/ui/input";
import { categoryName } from "@/data/bis";
import { useBisData } from "@/lib/bis-queries";
import { searchProducts } from "@/lib/search";
import { pageHead } from "@/lib/seo";

const schema = z.object({
  q: fallback(z.string(), "").default(""),
  category: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/standards")({
  validateSearch: zodValidator(schema),
  head: () => pageHead("Explore BIS Standards", "Browse sample Indian Standards by IS number, title or product category."),
  component: StandardsPage,
});

function StandardsPage() {
  const { q, category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { products } = useBisData();
  const results = searchProducts(q, category, products);
  const go = (next: { q: string; category: string }) => void navigate({ to: "/standards", search: next, replace: true });

  return (
    <>
      <PageHeader icon={BookOpen} title="Explore BIS Standards" description="Search by IS number or standard title, and filter by product category." />
      <div className={`${container} py-8`}>
        <div className="grid gap-4 sm:grid-cols-2 lg:max-w-3xl">
          <div>
            <label htmlFor="std-q" className="mb-1.5 block text-sm font-medium">IS number or title</label>
            <Input id="std-q" className="h-10 bg-card" value={q} placeholder="e.g. IS 374 or helmets" onChange={(e) => go({ q: e.target.value, category })} />
          </div>
          <CategorySelect value={category} onChange={(v) => go({ q, category: v })} />
        </div>
        {results.length === 0 ? (
          <div className="mt-6">
            <EmptyState icon={SearchX} title="No matching standard found">
              <p>Try a different IS number, a shorter title, or clear the category filter.</p>
            </EmptyState>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {results.map((p) => (
              <article key={p.id} className="card-lift rounded-2xl border border-border bg-card p-6 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-primary px-2.5 py-1 font-semibold text-primary-foreground">{p.standard.number}</span>
                  <div className="flex flex-wrap gap-2"><RecordBadge sampleOnly={Boolean(p.sampleOnly)} /><VerifyBadge /></div>
                </div>
                <h2 className="mt-3 text-base font-semibold">{p.standard.title}</h2>
                <p className="mt-2 text-muted-foreground">{p.standard.description}</p>
                <dl className="mt-3 space-y-1">
                  <div><dt className="inline font-medium">Applies to: </dt><dd className="inline text-muted-foreground">{p.standard.appliesTo}</dd></div>
                  <div><dt className="inline font-medium">Category: </dt><dd className="inline text-muted-foreground">{categoryName(p.categoryId)}</dd></div>
                  <div><dt className="inline font-medium">Status: </dt><dd className="inline text-muted-foreground">{p.standard.status}</dd></div>
                  <div><dt className="inline font-medium">Last updated: </dt><dd className="inline text-muted-foreground">{p.standard.lastUpdated}</dd></div>
                </dl>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <OfficialLink href={p.standard.referenceUrl}>Official BIS reference</OfficialLink>
                  <div className="flex items-center gap-3">
                    <BookmarkButton productId={p.id} standardNumber={p.standard.number} />
                    <Link to="/products/$productId" params={{ productId: p.id }} className="font-medium text-sky hover:underline">View product</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
