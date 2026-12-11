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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- All atlas content (heroes, stages, candidates, routes, evidence) lives in `src/data/`; components never hard-code places. Why: the same dataset feeds the site and the report.
- A stage is a narrative node; alternative locations are candidates under it; whole-voyage reconstructions are routes referencing stage/candidate ids. Why: keeps single-site studies separate from full routes.
- Leaflet is imported only in `src/components/atlas/AtlasMap.tsx`, loaded with React.lazy inside ClientOnly. Why: Leaflet touches `window` and breaks SSR.
- Map selection state (hero, route, stage, cand, compare) lives in URL search params on `/`. Why: views are shareable and screenshot-reproducible.
- Hero colours are CSS tokens `--hero-<id>` exposed as `--hc` via the `hero-<id>` class. Why: map SVG and UI share one colour source.
- Clean offshore ink in OSM tile canvases with the pure `clean-ocean` helper; keep route overlays separate. Why: preserves original land detail without maritime outlines or changing voyage data.
- Regional readings, literary parallels and research notes are candidates with `coords: null` and kind `unlocated`; traditions or events on no route are stages left out of every route (shown as related places). Why: they get a card without implying a pin or a leg.
- A place visited twice is two stages sharing one candidate array; the map draws one marker per coordinate. Why: each visit has its own passage without duplicating location records.
