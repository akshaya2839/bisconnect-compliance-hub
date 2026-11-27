import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { ALL_DOC_ITEMS, DOCUMENT_CATEGORIES } from "@/data/bis";
import { appActions, useAppState } from "@/lib/app-store";
import { completionPercent } from "@/lib/search";

export function DocChecklist() {
  const { checklist } = useAppState();
  const done = ALL_DOC_ITEMS.filter((i) => checklist.includes(i.id)).length;
  const percent = completionPercent(done, ALL_DOC_ITEMS.length);

  return (
    <div className="space-y-5">
      <div>
        <div className="mb-2 flex items-center justify-between text-sm font-medium">
          <span>{done} of {ALL_DOC_ITEMS.length} documents ready</span>
          <span aria-live="polite">{percent}% complete</span>
        </div>
        <Progress value={percent} />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {DOCUMENT_CATEGORIES.map((c) => (
          <fieldset key={c.id} className="rounded-xl border border-border bg-card p-4">
            <legend className="px-1 text-sm font-semibold">{c.name}</legend>
            <ul className="space-y-2.5">
              {c.items.map((item) => (
                <li key={item.id} className="flex items-start gap-3 text-sm">
                  <Checkbox id={item.id} className="mt-0.5" checked={checklist.includes(item.id)} onCheckedChange={() => appActions.toggleDoc(item.id)} />
                  <label htmlFor={item.id} className="cursor-pointer">{item.label}</label>
                </li>
              ))}
            </ul>
          </fieldset>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        The exact document requirements depend on the applicable certification scheme.
      </p>
    </div>
  );
}
