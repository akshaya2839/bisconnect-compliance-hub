import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { DemoBadge } from "@/components/badges";
import { CategoryIcon } from "@/components/category-icon";
import { container } from "@/components/page-header";
import { ProductSearch } from "@/components/product-search";
import { MODULES } from "@/components/site-nav";
import { CATEGORIES, POPULAR_SEARCHES } from "@/data/bis";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Simplifying Indian Standards Compliance",
      "Find the right BIS standards, testing requirements, certification guidance and recognized laboratories in one place.",
    ),
  component: Index,
});

const STEPS = [
  "Search your product",
  "Identify the Indian Standard",
  "Understand the tests",
  "Follow certification guidance",
  "Complete the document checklist",
  "Find a testing laboratory",
];

function Index() {
  return (
    <>
      <section className="bg-hero text-primary-foreground">
        <div className={`${container} py-16 text-center sm:py-24`}>
          <DemoBadge label="Prototype with sample data" />
          <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold sm:text-6xl">
            Simplifying Indian Standards Compliance
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-primary-foreground/80">
            Find the right BIS standards, testing requirements, certification guidance and
            recognized laboratories – all in one place.
          </p>
          <div className="mx-auto mt-8 max-w-2xl text-foreground">
            <ProductSearch large />
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-2 text-sm">
            {POPULAR_SEARCHES.map((q) => (
              <Link
                key={q}
                to="/search"
                search={{ q }}
                className="rounded-full bg-primary-foreground/10 px-3 py-1 ring-1 ring-primary-foreground/20 transition-colors hover:bg-primary-foreground/20"
              >
                {q}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={`${container} py-14`}>
        <h2 className="text-2xl font-bold sm:text-3xl">Popular product categories</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.id}
              to="/search"
              search={{ category: c.id }}
              className="card-lift rounded-2xl border border-border bg-card p-5"
            >
              <span className="grid size-11 place-content-center rounded-xl bg-secondary text-primary">
                <CategoryIcon id={c.id} className="size-5" />
              </span>
              <h3 className="mt-4 font-semibold">{c.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.blurb}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-secondary">
        <div className={`${container} py-14`}>
          <h2 className="text-2xl font-bold sm:text-3xl">How the platform works</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s} className="flex items-center gap-4 rounded-2xl bg-card p-5 shadow-xs">
                <span className="grid size-10 shrink-0 place-content-center rounded-full bg-primary font-display font-bold text-primary-foreground">
                  {i + 1}
                </span>
                <span className="font-medium">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${container} py-14`}>
        <h2 className="text-2xl font-bold sm:text-3xl">Key features</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((m) => (
            <Link key={m.to} to={m.to} className="card-lift group rounded-2xl border border-border bg-card p-5">
              <m.icon className="size-6 text-sky" aria-hidden="true" />
              <h3 className="mt-3 font-semibold">{m.label}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{m.description}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-sky">
                Open <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
