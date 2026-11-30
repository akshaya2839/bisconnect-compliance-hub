import { useBisData, type BackendStatus } from "@/lib/bis-queries";
import { cn } from "@/lib/utils";

const LABELS: Record<BackendStatus, string> = {
  checking: "Checking backend…",
  connected: "Backend connected",
  partial: "Backend partly connected: some sample data shown",
  sample: "Backend not reachable: showing sample data",
};

export function BackendStatusIndicator() {
  const { status } = useBisData();
  return (
    <p role="status" className="inline-flex items-center gap-2 text-xs text-primary-foreground/70">
      <span
        aria-hidden="true"
        className={cn(
          "size-2 rounded-full bg-primary-foreground/40",
          status === "connected" && "bg-success",
          (status === "sample" || status === "partial") && "bg-saffron",
        )}
      />
      {LABELS[status]}
    </p>
  );
}
