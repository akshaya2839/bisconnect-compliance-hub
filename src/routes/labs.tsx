import { createFileRoute } from "@tanstack/react-router";
import { fallback, zodValidator } from "@tanstack/zod-adapter";
import { MapPin, SearchX } from "lucide-react";
import { z } from "zod";
import { DemoBadge, GuidanceNotice, OfficialLink } from "@/components/badges";
import { container, EmptyState, PageHeader } from "@/components/page-header";
import { CategorySelect } from "@/components/product-picker";
import { Input } from "@/components/ui/input";
import { categoryName } from "@/data/bis";
import { useBisData } from "@/lib/bis-queries";
import { pageHead } from "@/lib/seo";

const schema = z.object({
  category: fallback(z.string(), "").default(""),
  location: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/labs")({
  validateSearch: zodValidator(schema),
  head: () => pageHead("Find Testing Laboratories", "Search sample laboratory records by product category, city or state."),
  component: LabsPage,
});

function LabsPage() {
  const { category, location } = Route.useSearch();
  const navigate = Route.useNavigate();
  const go = (next: { category: string; location: string }) => void navigate({ to: "/labs", search: next, replace: true });
  const where = location.trim().toLowerCase();
  const { labs: allLabs } = useBisData();
  const labs = allLabs.filter(
    (l) =>
      (!category || l.categoryIds.includes(category)) &&
      (!where || `${l.city} ${l.state}`.toLowerCase().includes(where)),
  );

  return (
    <>
      <PageHeader icon={MapPin} title="Find Testing Laboratories" description="Search by product category, city or state." />
      <div className={`${container} space-y-6 py-8`}>
        <GuidanceNotice>
          All laboratories below are demo records with placeholder names and addresses. None is
          presented as BIS-recognised. Use the official BIS website for the current list.
        </GuidanceNotice>
        <div className="grid gap-4 sm:grid-cols-2 lg:max-w-3xl">
          <CategorySelect value={category} onChange={(v) => go({ category: v, location })} />
          <div>
            <label htmlFor="lab-loc" className="mb-1.5 block text-sm font-medium">City or state</label>
            <Input id="lab-loc" className="h-10 bg-card" value={location} placeholder="e.g. Mumbai or Gujarat" onChange={(e) => go({ category, location: e.target.value })} />
          </div>
        </div>
        {labs.length === 0 ? (
          <EmptyState icon={SearchX} title="No laboratory records match">
            <p>Try another city or state, or clear the category filter.</p>
          </EmptyState>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {labs.map((l) => (
              <article key={l.id} className="card-lift rounded-2xl border border-border bg-card p-6 text-sm">
                <DemoBadge label="Demo laboratory record" />
                <h2 className="mt-3 text-base font-semibold">{l.name}</h2>
                <dl className="mt-3 space-y-1.5">
                  <div><dt className="inline font-medium">Address: </dt><dd className="inline text-muted-foreground">{l.address}</dd></div>
                  <div><dt className="inline font-medium">Contact: </dt><dd className="inline text-muted-foreground">{l.contact ?? "Not verified, so not shown"}</dd></div>
                  <div><dt className="inline font-medium">Categories: </dt><dd className="inline text-muted-foreground">{l.categoryIds.map(categoryName).join(", ")}</dd></div>
                  <div><dt className="inline font-medium">Testing capabilities: </dt><dd className="inline text-muted-foreground">{l.capabilities.join(", ")}</dd></div>
                  <div><dt className="inline font-medium">Recognition / accreditation: </dt><dd className="inline text-warning-foreground">{l.recognition}</dd></div>
                </dl>
                <div className="mt-4 border-t border-border pt-4">
                  <OfficialLink href={l.referenceUrl}>Check official BIS laboratory information</OfficialLink>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
