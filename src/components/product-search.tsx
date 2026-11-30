import { Link, useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState, type FormEvent } from "react";
import { CategoryIcon } from "@/components/category-icon";
import { categoryName } from "@/data/bis";
import { appActions } from "@/lib/app-store";
import { useBisData } from "@/lib/bis-queries";
import { searchProducts } from "@/lib/search";
import { cn } from "@/lib/utils";

export function ProductSearch({
  initialQuery = "",
  category = "",
  large = false,
}: {
  initialQuery?: string;
  category?: string;
  large?: boolean;
}) {
  const navigate = useNavigate();
  const [query, setQuery] = useState(initialQuery);
  const [open, setOpen] = useState(false);
  const { products } = useBisData();
  const suggestions = query.trim() ? searchProducts(query, "", products).slice(0, 6) : [];

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    appActions.addSearch(query);
    setOpen(false);
    void navigate({ to: "/search", search: { q: query.trim(), category } });
  }

  return (
    <div
      className="relative"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <form
        onSubmit={onSubmit}
        role="search"
        className={cn(
          "flex items-center gap-2 rounded-xl border border-input bg-card p-1.5 shadow-elegant transition-shadow focus-within:ring-2 focus-within:ring-ring",
          large && "p-2",
        )}
      >
        <Search
          className={cn("ml-2 size-5 shrink-0 text-muted-foreground", large && "ml-3")}
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Search a product, e.g. electric fan, helmet, cement"
          aria-label="Search products"
          autoComplete="off"
          className={cn(
            "min-w-0 flex-1 bg-transparent px-1 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-hidden",
            large && "text-base",
          )}
        />
        <button
          type="submit"
          className={cn(
            "inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-sky",
            large && "px-6 py-3",
          )}
        >
          Search
        </button>
      </form>

      {open && suggestions.length > 0 ? (
        <ul
          aria-label="Suggested products"
          className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-xl border border-border bg-popover text-left text-popover-foreground shadow-elegant"
        >
          {suggestions.map((p) => (
            <li key={p.id}>
              <Link
                to="/products/$productId"
                params={{ productId: p.id }}
                onClick={() => appActions.addSearch(p.name)}
                className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-accent focus:bg-accent focus:outline-hidden"
              >
                <span className="grid size-8 shrink-0 place-content-center rounded-lg bg-secondary text-primary">
                  <CategoryIcon id={p.categoryId} className="size-4" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium">{p.name}</span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {categoryName(p.categoryId)} · {p.standard.number}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
