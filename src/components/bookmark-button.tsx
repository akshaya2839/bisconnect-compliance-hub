import { Bookmark, BookmarkCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { appActions, useAppState } from "@/lib/app-store";

export function BookmarkButton({ productId, standardNumber }: { productId: string; standardNumber: string }) {
  const saved = useAppState().bookmarks.includes(productId);
  return (
    <Button
      type="button"
      variant={saved ? "secondary" : "outline"}
      size="sm"
      aria-pressed={saved}
      onClick={() => {
        appActions.toggleBookmark(productId);
        toast(saved ? `${standardNumber} removed from saved standards` : `${standardNumber} saved`);
      }}
    >
      {saved ? <BookmarkCheck /> : <Bookmark />}
      {saved ? "Saved" : "Save"}
    </Button>
  );
}
