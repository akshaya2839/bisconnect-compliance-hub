<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- All standards, tests, documents and labs are demo records in `src/data/bis.ts`; every record keeps a reference link and an unverified flag. Why: nothing may be presented as official BIS fact.
- Screens read products and labs only through `useBisData()` in `src/lib/bis-queries.ts`, never from `PRODUCTS`/`LABS` directly; `src/data/bis.ts` is the fallback. Why: the user's Express backend is the data source and sample data must cover it when unreachable.
- Backend calls go through `src/lib/api.ts` and run in the browser only (`useQuery`, no loaders or server functions). Why: the SSR server cannot reach a backend on the user's localhost.
- Backend-to-frontend field mapping lives only in `src/lib/api-adapters.ts`; missing compliance fields come from the sample record with the same product ID or are shown as not available, never inferred. Why: the user forbids invented compliance information.
- Per-device state (history, viewed, bookmarks, checklist) goes through `src/lib/app-store.ts`. Why: the prototype has no login and must stay SSR-safe.
- Feedback is written only via `src/lib/feedback.functions.ts` (insert-only table). Why: visitors must never read others' feedback.
