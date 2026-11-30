import { Link } from "@tanstack/react-router";
import { ShieldAlert } from "lucide-react";
import { OFFICIAL_BIS_URL, OFFICIAL_PORTAL_URL } from "@/data/bis";
import { BackendStatusIndicator } from "@/components/backend-status";
import { Logo } from "@/components/logo";
import { container } from "@/components/page-header";
import { MODULES } from "@/components/site-nav";

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-navy-deep text-primary-foreground">
      <div className={`${container} grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]`}>
        <div>
          <Logo inverted />
          <p className="mt-4 max-w-sm text-sm text-primary-foreground/70">
            A student prototype that brings Indian Standards, testing, certification guidance and
            laboratory information together in one place. All records are sample data.
          </p>
          <div className="mt-4">
            <BackendStatusIndicator />
          </div>
        </div>
        <div>
          <h2 className="text-sm font-semibold tracking-wide uppercase">Modules</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-primary-foreground/75">
            {MODULES.map((m) => (
              <li key={m.to}>
                <Link to={m.to} className="transition-colors hover:text-primary-foreground">
                  {m.short}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold tracking-wide uppercase">Official sources</h2>
          <ul className="mt-3 space-y-2 text-sm text-primary-foreground/75">
            <li>
              <a href={OFFICIAL_BIS_URL} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary-foreground">
                Bureau of Indian Standards website
              </a>
            </li>
            <li>
              <a href={OFFICIAL_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary-foreground">
                BIS online certification portal
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className={`${container} flex items-start gap-3 py-6 text-sm text-primary-foreground/80`}>
          <ShieldAlert className="mt-0.5 size-5 shrink-0 text-saffron" aria-hidden="true" />
          <p>
            <strong className="text-primary-foreground">Disclaimer:</strong> This platform is an
            informational assistance tool and is not an official BIS portal. Users must verify the
            latest standards, compulsory certification requirements, testing procedures and
            recognized laboratory details through official BIS sources before making compliance
            decisions.
          </p>
        </div>
      </div>
    </footer>
  );
}
