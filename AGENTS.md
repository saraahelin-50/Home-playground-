# Home Playground agent guide

## First request you can paste

> Read AGENTS.md and README.md. Set up Home Playground locally, start it, check that the apartment renders in Dollhouse, Plan and Walk, then give me the local link and leave the server running. Don't publish anything or change my saved design.

## Local setup

- Work at the repository root. Check `node -v` and `npm -v`; prefer Node 24 LTS with npm. Run `npm ci` on a new clone. Use `npm start` and keep that process running while the user plays. URL: `http://127.0.0.1:43104/`. No build, environment variables, parent repository, Blender installation or original scene is required.
- If the port is busy, check the existing page before starting a second server. Never stop someone else's process. Keep the loopback binding and exact host check. Do not use a generic static server: the binary needs `Content-Encoding: gzip`.
- Confirm the loading notice disappears, the model is rendered and top-level cameras work. Don't report success from HTTP 200 alone. If WebGL is unavailable, say so. For further troubleshooting see README.md.

## Code map

- `src/index.html`, `src/style.css`: responsive controls, dialogs and local import map. Keep Dollhouse, Walk and Plan one click away.
- `src/serve.js`: explicit local file allowlist, including npm-provided Three.js modules. Add new browser modules here. Use relative imports. No remote runtime requests.
- `src/main.js`: Three.js scene, packed mesh loading, furniture pivots, cameras, input, preview/apply/cancel, history, lighting, Walk interactions and local PNG rendering. `design` is committed state; `displayed` includes previews. Preserve undo and cancel semantics.
- `src/layout.js`: metric dimensions, attachments, support rules, rotated footprints, staging and save migrations. Z points up. Positions are metres, editor lengths centimetres, rotation degrees. Keep `nativeSizes` aligned with the exported mesh origins. Update `restoreDesign` and regression fixtures when changing defaults or saved formats.
- `src/ideas.js`: room proposals, placement and a 10 cm grid access check for a 34 cm avatar. Preserve other rooms and deliberate changes. Don't shrink pieces silently to make a plan fit.
- `src/art.js`: procedural doll, furniture variants, fixed table, measured wardrobe, makeup table, fish and rug. `src/harbor.js`: original procedural Walk window views. Keep randomness seeded.
- `assets/home.json` indexes material batches, fixture bounds and walls. `assets/home.bin.gz` holds matching compressed triangles (six signed 16-bit values per vertex: XYZ scaled by 4000 with a 5 m X offset, then normals scaled by 32000). These two runtime files are **tracked inputs**, not disposable build output. Keep them paired. Prefer procedural replacements rather than editing the binary. The loader must advance its offset even for skipped meshes.

## Scale and assumptions

The double bed is 200 × 160 cm, and the window desk is 120 × 80 cm. The 200 cm-high wardrobe run is 210 × 35 cm with a 60 cm corner extending 50 cm more (85 cm overall depth), mirror on the inner return. The aquarium is 95 × 40 × 98 cm including stand. The makeup table is 100 × 42 × 132 cm. The 200 × 245 cm plain deep-pile rug is resizable. Keep the rounded kitchen table fixed and independent of styles. Other dimensions and clearances are provisional; this is not a construction or safety assessment.

## Development checks

1. Run the server. In a second terminal run `npx playwright install chromium` once for the optional browser checks, then `npm run review`. The review uses a fresh browser profile, tests geometry and interactions, and writes ignored images under `output/`. Software WebGL can take several minutes.
2. Inspect the resulting pixels. Compare desktop and phone widths, both overhead views, a Walk close-up, and daylight versus evening. Check browser errors and loading failures. For movement or animation compare multiple frames.
3. For editor changes, try an invalid placement, click-away apply, Escape, undo/redo, staging and restore in an isolated browser profile. For dimension changes check meshes, props, footprints, thumbnails, all proposals, old saves and Walk. Do not overwrite a user's browser save to test.
4. Keep changes focused. Update the relevant documentation and tests. `git diff --check` before delivery. Do not commit dependencies, screenshots, generated renders, private references, browser data, credentials or local paths.

## Privacy

This is a generic apartment model based on a complex of hundreds of identical apartments, with no real apartment-specific data. Generic design ideas and apartment layouts may be stored. Keep the repository private and the app local. No Pages, tunnels, deployment, analytics, third-party uploads or public sharing without explicit informed permission. The app saves one design in browser local storage (`playground.003.v1`, independently versioned payload). Do not store browser saves, original photos or private references in this repository.
