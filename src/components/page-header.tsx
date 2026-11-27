import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export const container = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";

export function PageHeader({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="bg-hero text-primary-foreground">
      <div className={`${container} py-10 sm:py-12`}>
        <div className="flex items-start gap-4">
          <span className="hidden size-12 shrink-0 place-content-center rounded-xl bg-primary-foreground/10 ring-1 ring-primary-foreground/20 sm:grid">
            <Icon className="size-6" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
            <p className="mt-2 max-w-2xl text-primary-foreground/80">{description}</p>
          </div>
        </div>
        {children ? <div className="mt-6">{children}</div> : null}
      </div>
    </section>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-input bg-card p-8 text-center sm:p-12">
      <span className="mx-auto grid size-12 place-content-center rounded-full bg-secondary text-primary">
        <Icon className="size-6" aria-hidden="true" />
      </span>
      <h2 className="mt-4 text-lg font-semibold">{title}</h2>
      <div className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">{children}</div>
    </div>
  );
}
