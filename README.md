# Home Playground

Arrange a furnished apartment in 3D, compare styles and walk through your design. Everything needed to draw the apartment is included. No Blender, separate asset download, cloud account or API keys are needed to run it.

## Start on your computer

1. Install [Node.js 24 LTS](https://nodejs.org/) with npm. Use a current browser with hardware acceleration and WebGL 2.
2. Clone this repository, or extract its ZIP. Open the folder containing `package.json` in your editor.
3. In that folder's terminal, run these commands, one at a time:

   ```sh
   npm ci
   npm start
   ```

4. Leave the terminal open and visit **[http://127.0.0.1:43104/](http://127.0.0.1:43104/)**. Press Ctrl+C in the terminal to stop. Next time, just run `npm start` unless dependencies changed.

For an AI coding assistant, see [AGENTS.md](AGENTS.md). You can start by pasting:

> Read AGENTS.md and README.md. Set up Home Playground locally, start it, check that the apartment renders in Dollhouse, Plan and Walk, then give me the local link and leave the server running. Don't publish anything or change my saved design.

## Try it

- **Dollhouse:** drag the floor to orbit or scroll to zoom. Drag a piece, then click empty space to apply. Escape cancels. The editor has rotation, finish and size controls where supported. Select either bed to choose from eight designs and recolor its stand, linens, blanket, throw and pillow separately; sofa pillows and its throw can also be recolored.
- The window chair can overlap the window desk, so it can be tucked underneath it.
- **Finish colors:** apply a custom color to add it to the seven recent color swatches, replacing the least recently used color. The swatches are remembered in this browser independently of saved designs; cancelled previews do not change them.
- **Plan:** drag the floor to pan. The green staging mat is temporary parking for furniture, including the makeup table. Use **Furniture** to find hidden objects, show the mat again or select a piece and use **Locate**.
- **Layouts:** the apartment starts with its furnished base layout and colors. Preview 12 living-room or 10 bedroom proposals. Apply recalls missing items; Undo reverses the layout. A real fit conflict needs resolving first. Measurements are for planning, not construction.
- **Furniture style** and **Apartment style** are independent. Scroll the preview strips. Apply or Cancel, then try **Colors** and **Lighting**. The living-room rug is solid deep pile in every style.
- **Walk:** use WASD, arrows or onscreen buttons. Drag to look around. Choose a seat or bed and press E to rest or get up. V faces a window. The skyline is an artistic interpretation.
- **Designs → Save** replaces one slot in this browser profile at this exact address. On opening, the app shows the base layout; **Restore** loads your saved slot. Saving does not create a GitHub file or sync to another device. **View → Render current view** makes a local PNG, not an editable design.

The living room is modeled with a 422 cm window wall and 469 cm clear depth, with 475 cm side-wall extents. Viewed from inside, the 281 cm window has 74 cm to its left and 67 cm to its right. The opposite entrance opening is 100 cm wide; its exact position and the opening heights remain approximate. Existing saved designs keep their furniture positions and may need clearance adjustments for the revised room.

Default living-room furniture measures: double bed 200 × 160 cm, window desk 120 × 80 cm, makeup table 100 × 42 × 132 cm, and aquarium with white shelved stand 95 × 40 × 98 cm. The 200 cm-high corner wardrobe has a 210 × 35 cm run and a 60 cm-wide return extending 50 cm, for an overall 210 × 85 cm footprint. A separate 70 × 60 × 200 cm wardrobe extension is available on the staging mat to place beside it. Earlier saved beds at the old default size are updated; custom sizes and positions are retained.

## Troubleshooting

| Symptom | What to do |
| --- | --- |
| `npm` not found / missing `package.json` | Reopen the terminal after installing Node. Run `node -v` and `npm -v` in the folder containing `package.json`. |
| Install fails | Internet access to your npm registry is needed for `npm ci`. Check connectivity and the npm error before retrying. The lockfile does not require a particular organization or registry. |
| `EADDRINUSE` | Another server may be running. Open the link first, or stop your earlier terminal with Ctrl+C. |
| Blank or stuck loading | Use the exact `127.0.0.1` URL above, not `localhost`, `file://` or a generic preview server. Check WebGL 2, reload, and look at the terminal and browser console. Confirm `assets/home.json` and `assets/home.bin.gz` exist. Keep the latter compressed. |
| Slow rendering | Enable hardware acceleration, close other graphics-heavy tabs or reduce the window size. The optional PNG render takes several passes. |
| Saved design missing | Use the same browser, profile, address and port. Private browsing and clearing site data can erase the save. |

## Publish on GitHub Pages

The `Deploy to GitHub Pages` workflow publishes the app from `main`. It builds a static `dist/` folder, includes the Three.js modules, and expands the bundled apartment binary because static hosting cannot set the local server's gzip response header. The app uses relative URLs and works from the repository project-site path.

GitHub Pages is available for private repositories only on paid plans. This repository uses the Free plan, so it must be public for Pages to work. A public repository and Pages site expose the source and detailed apartment model to anyone. Browser-saved designs remain in the browser and are not uploaded by the app. After the workflow is on `main`, choose **Settings → Pages → GitHub Actions** if GitHub has not selected it automatically. The site URL is `https://saraahelin-50.github.io/Home-playground-/` after a successful deployment.

For local use, the server still listens only on this computer. Do not expose it or share screenshots without permission.

Runtime: [Three.js](https://github.com/mrdoob/three.js) ([MIT](THREE-LICENSE.txt)). Optional browser review: [Playwright](https://github.com/microsoft/playwright) (Apache-2.0).
