import { Download, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import type { Product } from "@/data/bis";
import { labsFor, useBisData } from "@/lib/bis-queries";
import { downloadComplianceSummary } from "@/lib/compliance-pdf";

export function DownloadSummaryButton({ product }: { product: Product }) {
  const [busy, setBusy] = useState(false);
  const { labs } = useBisData();
  return (
    <Button
      type="button"
      size="sm"
      disabled={busy}
      onClick={async () => {
        setBusy(true);
        try {
          await downloadComplianceSummary(product, labsFor(labs, product.categoryId));
          toast.success("Compliance summary downloaded");
        } catch {
          toast.error("The PDF could not be created. Please try again.");
        } finally {
          setBusy(false);
        }
      }}
    >
      {busy ? <Loader2 className="animate-spin" /> : <Download />}
      Download PDF summary
    </Button>
  );
}
