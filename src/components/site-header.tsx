import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/logo";
import { container } from "@/components/page-header";
import { MODULES } from "@/components/site-nav";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/90 backdrop-blur-md">
      <div className="flex h-1" aria-hidden="true">
        <span className="flex-1 bg-saffron" />
        <span className="flex-1 bg-card" />
        <span className="flex-1 bg-india-green" />
      </div>
      <div className={`${container} flex h-16 items-center justify-between gap-4`}>
        <Link to="/" aria-label="BISConnect home" className="shrink-0">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
          {MODULES.map((m) => (
            <Link
              key={m.to}
              to={m.to}
              className="rounded-md px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              activeProps={{ className: "bg-secondary text-primary" }}
            >
              {m.short}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-10 cursor-pointer place-content-center rounded-md border border-border text-primary transition-colors hover:bg-accent xl:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open ? (
        <nav aria-label="Mobile" className="border-t border-border bg-card xl:hidden">
          <div className={`${container} grid gap-1 py-3 sm:grid-cols-2 md:grid-cols-3`}>
            {MODULES.map((m) => (
              <Link
                key={m.to}
                to={m.to}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                activeProps={{ className: "bg-secondary text-primary" }}
              >
                <m.icon className="size-4 shrink-0 text-sky" aria-hidden="true" />
                {m.label}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
