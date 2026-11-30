import { ExternalLink, FlaskConical, ShieldAlert } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function DemoBadge({ label = "Demo data", className }: { label?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-warning px-2.5 py-0.5 text-xs font-semibold text-warning-foreground",
        className,
      )}
    >
      <FlaskConical className="size-3" aria-hidden="true" />
      {label}
    </span>
  );
}

export const SAMPLE_ONLY_LABEL = "Sample data – not verified BIS information";

/** Demo badge for a product; says so plainly when the record exists only in the sample data. */
export function RecordBadge({ sampleOnly }: { sampleOnly: boolean }) {
  return sampleOnly ? <DemoBadge label={SAMPLE_ONLY_LABEL} /> : <DemoBadge />;
}

export function VerifyBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-warning-foreground/30 px-2.5 py-0.5 text-xs font-medium text-warning-foreground",
        className,
      )}
    >
      <ShieldAlert className="size-3" aria-hidden="true" />
      Needs official verification
    </span>
  );
}

export function OfficialLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-sm font-medium text-sky underline-offset-4 transition-colors hover:underline"
    >
      {children}
      <ExternalLink className="size-3.5" aria-hidden="true" />
    </a>
  );
}

/** Banner that separates general guidance from official BIS decisions. */
export function GuidanceNotice({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-warning-foreground/20 bg-warning p-4 text-sm text-warning-foreground">
      <ShieldAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <p>{children}</p>
    </div>
  );
}
