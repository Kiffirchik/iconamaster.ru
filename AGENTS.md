# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## Iconamaster prototype constraints

### Restoration preview — issue #2

- Keep the existing /restoration address. Lead with the workshop's icon comparison and a photo enquiry, and keep the material about wall paintings separate. Show a local preview before any publication.
- On 25 December 2026 the owner approved the reviewed restoration page for MTW publication and requested closing #2 after verification. Prepare restoration advertising separately from the other icon campaigns.
- Record agreed findings in the parent GitHub issue and track implementation in linked issues. Keep financial and personal information out of GitHub. Close issues after approved completion.

### Commission enquiries

- The workshop paints new icons to order alongside sales of finished works. Keep these paths distinct. The owner approved publication of the reviewed /ikony-na-zakaz page on MTW with the full portrait of the iconographer at work on 24 December 2026. Preserve the separate article photograph.
- Use only the workshop's confirmed public contact details. Never use a private residential address from an advertising profile as the workshop location.

### Mobile homepage card spacing — 8 October 2026

- The owner requested matching top and bottom insets inside homepage icon cards on mobile. Do not stretch short cards to the tallest title in the entire catalogue; keep long titles complete and fit the mobile strip to the active card so the gap is not merely moved below it. Preserve desktop layout, filtering and swipe/button/keyboard navigation. Show a local preview before publication.
- The owner subsequently requested the same compact insets on desktop. Use natural card heights there too; fit the strip to the tallest currently visible card, including a partially visible next card, so other visible titles are not clipped and offscreen titles do not inflate the strip. Preserve mobile behavior and show this extension in the local preview without publishing.
- On 9 October 2026 the owner approved publishing both spacing fixes. Use a fresh-live-snapshot bundle-reference overlay, preserve every HTML text and all content/order/authentication files, push the verified source first, and retain rollback.

### Small visual polish — 8 October 2026

- The owner approved a local-only preview: active order buttons use a pointer cursor and subtle brightening on hover; disabled/submitting controls retain their distinct state.
- Frame the homepage certificate preview with a thin muted-gold border and a small dark inset. Keep the original image, full aspect ratio and full-photo link unchanged.
- After reviewing the desktop/mobile preview, the owner approved publishing this exact variant on 8 October 2026. Use a CSS-only overlay from a fresh live snapshot, preserve order records, content, scripts and authentication, and retain rollback.

### Order enquiries — 8 October 2026

- The owner requested a real «Заказать икону» form with email notification to the workshop. Prepare it for review; this is a new feature after the separately approved materials-copy publication.
- Use the selected published, in-stock icon and current server-side catalogue details. Collect a name, one callback contact (phone or email), optional comment and explicit consent for handling the enquiry.
- Keep enquiries private and preserve them across releases. Local previews must clearly state that they do not send email. A request is an enquiry pending workshop confirmation, not payment or an automatic reservation.
- The owner approved production publication on 8 October and confirmed `iconamaster@yandex.ru` as the notification recipient. Preserve live content, existing authentication and rollback; send one clearly labelled test and distinguish mail-server acceptance from confirmed inbox delivery.
- After the account rejected a catalogue budget below 3,500 RUB for seven days, the owner approved 7,000 RUB total for 9–15 October 2026: 3,500 RUB per campaign, current schedule, stop after the period. The owner was told that the balance needs topping up; no payment or overdraft is authorized.

### Approved materials copy publication — 8 October 2026

- The owner approved the homepage introduction «Рукописные иконы Московской мастерской» explaining that the workshop prepares paints by hand from mineral pigments, and a «Как мы готовим краски для икон →» link to `/articles/icon-painting-pigments`.
- Add the approved «Минеральные краски в нашей мастерской» opening to that article before its original illustrated historical content. Preserve all historical prose, images and their order; do not imply that every pigment described historically is used by the workshop today.
- The owner approved publication of this reviewed copy to MTW on 8 October 2026. Commit and push the verified source first, preserve live editor data, and retain a rollback copy. No basket, payment flow or order form is included: the existing order link opens WhatsApp, and the workshop receives a message only after the visitor sends it.
- In the same request the owner approved tightening advertising exclusions and price keywords, and preparing separate product and catalogue campaigns. Do not activate either campaign or assign a new test budget/date before agreement.

### Approved local shop preview — 7 October 2026

- The owner approved publication of this reviewed shop preview to MTW on 7 October 2026. Commit and push the verified source first, preserve live editable data and a rollback copy. Do not change ads. Purchase, payment and delivery changes are deferred.
- Retain the dark museum styling and compact introduction before the homepage catalog strip and editorial material. The strip includes all published, illustrated catalog works, with the eight curated slugs first and the rest in catalog order. Default to «В наличии» and offer «Все работы» and the actual availability states. Do not invent prices or availability; never include hidden works. Keep the separate full catalog unchanged.
- Add an «Образ / святой» filter to the selection and catalog. Multi-subject works belong to each relevant subject; distinguish namesakes and iconographic meanings.
- Use the horizontal strip on desktop and mobile: roughly 3–4 cards plus a next-card edge on wide screens, one large card plus an edge on phones. Desktop buttons advance by the visible group; mobile buttons advance one card. Keep a visible range counter, keyboard controls, no autoplay, no hijacking of vertical scrolling, reduced-motion support and reset on filter changes. Show compact homepage cards (photo, full title, price/availability and contact/detail links), leaving specifications on detail pages and in the separate catalog. Load images beyond the first group lazily.
- Use the owner's «Дом мастерская русского иконописца.docx» for a short family-workshop history, not a long biography or awards list.
- Show the original Blessing.jpeg with the precise description: Patriarch Alexy II's certificate given to the workshop collective on 14 May 2007. Do not imply a blanket endorsement of every item. Link to the complete original photograph.
- Public content/icons.json was reconciled read-only into the local preview on 7 October; preserve those live-editor prices, availability, purpose, description and publication edits in any future reconciliation.

- The approved dark museum mock controls layout and visual hierarchy, not icon content.
- Icon files are immutable originals. Do not use ImageGen, pixel editing, generative fill, or handcrafted replacements on them.
- Preview crops may remove only incidental photographic background; full images always use `object-fit: contain`.
- WhatsApp is primary; phone and email remain visible alternatives.
- Requested production changes are published directly to `https://iconamaster.ru` on MTW with a rollback copy preserved.
- Do not publish subsequent changes to Sites unless the user explicitly requests it.
- Before every MTW production deployment, commit and push the exact verified source to `https://github.com/Kiffirchik/iconamaster.ru`; deploy only after that push succeeds.
- Live text editing is enabled at `/corona/admin/content.php`. Hosting `content/*.json` is authoritative for edited text: preserve it and `.editor-state` during subsequent deployments. Never overwrite live edits with a Cargo export or repository snapshot without explicit reconciliation. Use `npm run build:mtw` to include the PHP editor and live templates; preserve the existing Corona login and its credentials.
