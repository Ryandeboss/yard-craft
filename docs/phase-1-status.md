# Phase 1 implementation status
Initial interactive prototype, not a completed commercial demo.
- ENV: procedural property with house, ground, plants, paths, fence, lighting and generated textures. Architectural realism, GLB assets and performance profiling remain incomplete.
- NAV: orbit, shortcuts, basic pointer lock walking and house/boundary collision. Smooth transitions and all-object collision not complete.
- BUILD: rectangular patio draft and dimensions, surface material changes, landscape and pergola placement, confirmation and validity, removal, undo/redo. Color variants and full surface-hover placement remain incomplete.
- PRICE: deterministic local rates, area conversion, breakdown, disclaimer. Flower and planter rates are additional fictional examples.
- COMP: before/after and hide controls presentation. No cinematic camera animation.
- BIZ: fictional branding, local-only form and canvas screenshot summary. No data transmitted.
- UX: direct scene, desktop overlays, mobile fallback; asset-loading progress not yet implemented.
- Architecture: catalog, pure project/pricing/validation, property rendering, navigation and UI separated. React state used for history initially rather than Zustand to keep dependency changes limited.
- Assets: all meshes and canvas textures generated from original code; no third-party asset downloads. Procedural assets are placeholders, not photorealistic commercial assets.
- Testing: build and browser checks pending; do not mark the demo complete until tested. No screenshots or video captured yet.
- Hosting: static Vite app on Vercel; no backend, database, accounts or paid API needed.
