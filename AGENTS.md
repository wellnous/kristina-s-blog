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

## Imported website
- Keep imported page markup and interactions in each TanStack route and retain captured CSS separately to preserve source structure.
- Preserve the source website's path names, query strings and fragments for local navigation so imported links stay on the preview origin.

## Travel journal redesign
- Keep a static, browser-safe journal catalogue extracted from original posts; this preserves the complete writing without requiring a backend.
- Retain captured source CSS separately and use shared reading and browsing components on the original URL paths; this keeps the redesign consistent and old links usable.
- Store journal photos as real files under public/journal and reference them by local path in the catalogue, keeping image order within each post; the repository stays self-contained when exported. The pointers in src/assets/journal are a CDN backup only.
- Derive reading anchors from catalogue blocks and explicit series order from the original trip sequence; navigation stays deterministic without changing the writing or treating publication dates as trip-day order.
- Keep merged-story aliases in the catalogue and redirect former slugs to their original chapter anchors; consolidated trips remain reachable through old links.
- Separate journal story lookup from browsing collections; category-specific lists must not break original story URLs.
- Split destination series at original content-block boundaries with explicit trip order and a legacy-route redirect; this preserves narrative and gallery ownership without inventing travel dates.
