# YardCraft — living project handoff / master context prompt

Last updated: December 28, 2026. Read this file before making changes. Treat it as a living record, not proof that untested functionality works. Update it on every project chat turn with decisions, changes, exact verification, blockers and next actions; do not erase relevant history.

## Owner intent and business
Ryan Clark is building a browser-based outdoor renovation simulator to demonstrate to residential contractors (patio installers, decorative concrete, hardscaping and deck builders). The experience combines Minecraft/The Sims-style building with professional architectural visualization. Contractors and homeowners should see a proposed renovation before construction and get illustrative live estimates. Commercial validation is the goal, not a complete SaaS. Product name YardCraft (other names considered OutdoorVision and TerraForge). Tagline: Build it before you break ground.

## Source of truth and deployment
- GitHub: https://github.com/Ryandeboss/yard-craft — main, public by owner's explicit choice for now.
- Public URL supplied by owner: https://yard-craft-rho.vercel.app/
- Vercel project yard-craft, project ID prj_86TADYqWa1lGRSwdfIGUYGG6sj2q.
- Vercel-only for Phase 1; no Render, Supabase, paid APIs, authentication or real lead submission. Owner can create backend/DB accounts if future requirements justify them. No secrets or customer data in repo.
- Vite root ., Node 22, npm install, npm run build (tsc --noEmit && vite build), output dist. npm run dev locally.
- Stack React 19, TypeScript, Vite, Three.js, React Three Fiber, Drei, Tailwind. React state for history initially instead of requested Zustand; revisit if complexity warrants. GLTF/GLB recommended for production-quality licensed assets.

## Phase 1 requirements and acceptance criteria
Use these IDs for status tracking. Prioritize a smaller set of polished working features, immediate interaction, intuitive design, visual realism, modular code, responsive browser rendering; no fake controls.
- ENV-01 complete realistic suburban house, front/back yards, driveway, walkway, grass, trees/shrubs and defined renovation zones; architectural proportions, not low-poly.
- ENV-02 PBR materials, realistic wood/concrete/brick/grass/stone textures, sunlight, soft shadows, ambient light, reflections, roughness, convincing sky. Commercially appropriate asset licenses. ENV-03 optimize meshes, texture sizes/compression, instancing/reuse, ordinary laptop responsiveness and quality settings if needed.
- NAV-01 WASD, mouse look, Shift sprint, Escape release, standing height, smooth movement and collisions with house/fences/major objects. NAV-02 separate visible-cursor design mode, inventory must not move camera. NAV-03 orbit/elevated zoom/rotation and smooth return to first person. NAV-04 front/back/driveway/patio shortcuts.
- UI-01 nearly full viewport 3D, floating branding top left, estimate top right, navigation crosshair, bottom toolbar, contextual right catalog, small hints bottom left. UI-02 approximately eight slots: patio, driveway, walkway, landscaping, pergola, fence, paint/siding, remove/restore; first five required, others clearly unavailable or omitted, number keys and selected states. UI-03 thumbnails/name/illustrative per-unit rates/colors/patterns, no typed prompts. UI-04 premium architectural/game UI, restrained neutral palette, clear readable type, spacing, subtle shadows, hover and micro-interactions; no clutter or neon.
- BUILD-01 direct surface select and hover highlight. BUILD-02 rectangular backyard patio: choose material, preview, resize, confirm, change and remove; valid/invalid feedback, ground alignment. BUILD-03 driveway material and color changes, preserve geometry; concrete/stamped/decorative pavers. BUILD-04 walkway same system, multiple materials/colors, optional width. BUILD-05 realistic shrubs/trees/flower beds/planters, preview/place/rotate/remove. BUILD-06 pergola over patio, preview/move/rotate/two options/remove, avoid solid intersections. BUILD-07 preview, valid/invalid indication, snapping. BUILD-08 Ctrl+Z, Ctrl+Y or Ctrl+Shift+Z, visible undo/redo, confirmed reset; all meaningful edits reversible.
- PRICE-01 deterministic data-driven engine, no AI. PRICE-02 fictional installed rates: standard concrete $10/sq ft, stamped $16, brick $19, natural stone $27, modern pavers $23, standard pergola $3500, premium $5500, shrub $95, tree $350. PRICE-03 immediate total update and subtle animation. PRICE-04 itemized quantities, dimensions, unit rates, subtotals and total, exclude unchanged original features. PRICE-05 disclaimer: demo rates, contractor review/site assessment required.
- COMP-01 original state independent. COMP-02 instant before/after with camera preserved. COMP-03 hide controls presentation, optional smooth automated backyard tour.
- BIZ-01 fictional contractor logo/name/colors/contact configured separately. BIZ-02 Request an Estimate form name/email/address/notes/current estimate/material summary; simulated confirmation explicitly no actual request. BIZ-03 screenshot, features/materials/dimensions/itemized estimate summary.
- UX-01 attractive property immediately, no login/tutorial, contextual hints. UX-02 non-gamers can complete renovations without WASD; orbit/shortcuts/tooltips. UX-03 touch experience or polished desktop recommendation fallback. UX-04 meaningful loading progress, essential assets first, no unexplained blank screen.
- Architecture modules: scene, cameras/navigation, selection, materials, placement, state/history, pricing/catalog, branding, summary and UI. Future multiple properties, contractor catalogs/pricing, saved projects/accounts, embeds, AI photo visualization and real-world reconstruction are design considerations only.
- Exclusions: auth, subscriptions, dashboards, CRM, listing APIs, AI/user-uploaded 3D reconstruction, multiplayer, engineering calculations, interiors, real lead transmission, AI video ads.
- Tests: actual browser environment load, first-person/camera/collisions, inventory, correct surface edits, patio sizing, landscaping/pergola placement/removal, invalid rejection, prices, undo/redo, before/after camera preservation, reset, simulated form, desktop layouts/mobile fallback, console errors. Playwright preferred. Screenshots original/editing/finished/estimate/form.
- Deliverables: public demo, source, setup/deployment, architectural decisions, asset inventory/licenses, test pass/fail report, screenshots, limitations, 30–45 second recording.
- Success: unfamiliar contractor understands purpose in 30 seconds; first-time user can explore, select/build patio, add pergola/plant, see cost, compare and view summary in ~2 minutes.

## Implementation and file map
- src/App.tsx: full-screen UI, five tools, state/history, before/after, form and screenshot summary.
- src/simulation/catalog.ts: material/object rates and fictional Evergreen Outdoor Co. branding. Extra flower/planter rates illustrative.
- src/simulation/project.ts: state/types, deterministic cost, bounds and placement validation, original property. World units meters converted to square feet.
- src/simulation/Property.tsx: procedural house, plants, fence, surfaces, generated canvas textures, previews.
- src/simulation/Scene.tsx: canvas, lighting/sky, orbit/pointer lock, basic collision and shortcuts.
- src/styles.css: overlay UI and responsive fallback.
- docs/phase-1-status.md: initial status snapshot. README.md: setup.
- All current assets procedurally generated, no third-party asset downloads. Not yet realistic enough for commercial demo.

## Status and limitations (not acceptance-test results)
M01 repo initialization complete; M02 Vercel integration complete; M03 foundation implemented and deployment READY, functional validation pending; M04 this handoff; M05 browser testing next; M06 photorealistic environment; M07 building mechanics; M08 UI polish; M09 contractor workflow; M10 final QA.
Implemented in code but not browser verified: five renovation tools, preview confirmation, basic validity, removal, undo/redo, pricing, before/after, presentation, screenshot summary, local-only form, mobile fallback.
Incomplete: realistic models/textures/reflections, performance profiling, full collision and smooth camera transitions, color variants, polished hover previews, full dimension display, logo/contact configuration polish, cinematic motion, loading progress, accessibility testing, screenshots/recording. React state used instead of Zustand. No database/persistence by design.
Known code areas to inspect: pointer lock lifecycle and camera spawn, collision with all placed objects, preview click raycasting and pergola positioning, before/after screenshot consistency, desktop overlay clipping, mobile WebGL load, surface material rates/units and history correctness.
Do not claim browser tests passed until exercised.

## Verification and next work
- Scaffold commit a23b1f4c3137f78f53f9751d90601639c15cca2c: Vercel READY.
- Foundation commit 131aed9ce7fbeec83ce39c28c1055fd579b9059f: Vercel production READY independently rechecked on Dec 28; deployment dpl_9y3STqY1EaApKvU85qD7PYPgHzXN. Build success does not establish rendering or interaction correctness.
- Owner provided public URL above. Local curl to that exact URL failed with DNS resolution error (curl 6); Chromium installed but inaccessible site from that environment. No browser screenshots or test results. Seek a network-enabled browser/CI runner; add automated tests and inspect artifacts before claiming success.
- Next: verify basic scene load and core workflows (patio 5×4 m with concrete should be 215 sq ft and $2,150 using existing rounded area logic), correct placement rules, history, comparison, form, mobile and console. Fix bugs before investing in photorealism. Then source licensed GLB/PBR assets and document provenance.
- Do not provision external services unless justified and discussed with owner.

## Changelog
- Dec 28: chose YardCraft repo name; initialized empty GitHub repo with Vite stack and starter scene; owner connected Vercel.
- Dec 28: received detailed Phase 1 proof-of-concept requirements; implemented broad functional foundation in main, documented limitations, kept Vercel-only. Owner confirmed public repo acceptable.
- Dec 28: owner requested living comprehensive handoff on every chat turn. Earlier response promised file but did not commit it.
- Dec 28: owner supplied production URL; verified Vercel READY for foundation and attempted exact public URL from local environment, DNS blocked; created this handoff with requirements and status. No new application behavior changed in this documentation step.

## Development batch — Dec 28, deployment budget
Owner explicitly requests minimal Vercel deployments. Preview deployments disabled via project settings request; work on development branch, keep main live stable, batch changes and test in GitHub Actions before a single intentional production merge. No manual deployment this turn. Current authoritative handoff is on development until merged. Added independent CI (Node 22, build, deterministic unit tests, Chromium Playwright against local production preview, screenshots/artifacts); results pending. Fixed default patio depth to 5m so a 4m pergola with clearance fits; new baseline 269 sq ft / $2690 concrete, with standard pergola $6190. Added finite coordinate validation, walking collision checks, pointer-lock exit on tool/view change and patio surface placement raycast routing. These are source changes, not browser-verified. Visual realism milestone remains pending; do not claim complete. Next inspect CI logs, fix issues, improve property assets and only then batch a release.

## Visual development batch — Dec 28
Prior development commit c5c88ad64274251c351b22c2a4df7f2e4eaedb81 passed GitHub Actions run 52381559838; job 162023139607 confirms dependency install, production build, unit tests, Chromium installation, browser tests, and artifact upload passed. These results cover the configured tests only, not every acceptance criterion. M05 initial automated QA passed. M06 started: modular procedural gable house with roof/trim/doors/windows/chimney, 512px generated grass/siding/shingle/paving textures, instanced foliage and branched plants, surrounding street and neighboring massing, environment lighting/reflections. Asset inventory added. No licensed external GLB assets yet; visual quality not verified by inspecting screenshots and photorealism not achieved or claimed. All work stays on development branch; no production merge or manual deploy. Next check new CI, inspect screenshots and refine visual quality and interactions. Deployment budget remains a constraint.

## Dec 28 — visual build correction and asset research
CI run 52382145918 failed at TypeScript compilation: Scene.tsx Lightformer scale props [12,12] and [6,6] incompatible with current Drei types. Replaced with scalar scales 12 and 6; awaiting new CI. Unit/browser tests skipped and no screenshots generated in failed run. Researched official CC0 candidate pages from Poly Haven and ambientCG; added shortlist to ASSET_INVENTORY.md. No third-party binaries integrated yet. Next verify build/browser run, inspect screenshot artifacts, acquire local 1K PBR maps and suitable optimized GLB models. Keep main unchanged and no manual deployment. Do not claim photorealism or latest tests passed until verified.

## Dec 28 — PBR asset implementation
Added a local PBR asset acquisition script, source manifest and runtime loader with procedural fallback. Concrete and modern pavers can use diffuse, normal and roughness maps when local verified assets exist. GitHub CI attempts download before building; source files committed but actual asset acquisition not verified and no binary models committed. Latest lighting-fix CI run 52386113670 still in progress at start of turn. No production merge or manual Vercel deployment. Next inspect CI acquisition/build/test results, make assets reproducibly available for production, inspect visual screenshots, then integrate vegetation GLBs.

## Dec 28 — consolidated refinement batch
User asks to continue all priorities in GitHub while conserving Vercel deployments. Runs 52386113670 and 52386553561 passed application QA; latter logs show asset acquisition failed (Missing 1K JPG concrete_pavement_02 diff), fallback worked, 2 Playwright tests passed, artifact 18087908123 generated but not visually inspected. This batch corrects asset request headers and candidate URL handling, adds itemized dimensions/units, history deduplication and cap, clickable placement nudges, graphics quality selector, overlay readability, summary screenshot consistency guard, and regression coverage for driveway, invalid pergola and graphics. No production merge or manual deployment. Remaining: verify actual asset files, integrate licensed vegetation GLB, inspect screenshots, refine camera/placement/color variants, accessibility, performance, full acceptance tests and recording. Do not claim Phase 1 complete. Next inspect CI logs and artifacts.
