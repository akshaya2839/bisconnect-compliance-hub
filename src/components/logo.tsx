import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-9", className)} aria-hidden="true">
      <rect width="64" height="64" rx="14" className="fill-primary" />
      <path
        d="M32 11 14 18v13c0 11.5 7.4 19.6 18 23 10.600-3.400 18-11.500 18-23V18z"
        className="fill-secondary"
      />
      <path
        d="m23.500 32.500 6 6 11.500-12.500"
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-primary"
      />
    </svg>
  );
}

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className={inverted ? "ring-1 ring-primary-foreground/30 rounded-[0.6rem]" : ""} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-lg font-extrabold tracking-tight",
            inverted ? "text-primary-foreground" : "text-primary",
          )}
        >
          BIS<span className={inverted ? "text-sky-soft" : "text-sky"}>Connect</span>
        </span>
        <span
          className={cn(
            "mt-1 hidden text-[0.65rem] font-medium tracking-wide uppercase sm:block",
            inverted ? "text-primary-foreground/70" : "text-muted-foreground",
          )}
        >
          Indian Standards &amp; Compliance Assistant
        </span>
      </span>
    </span>
  );
}
