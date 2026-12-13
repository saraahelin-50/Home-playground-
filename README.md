# Home Playground

Arrange a furnished apartment in 3D, compare styles and walk through your design. Everything needed to draw the apartment is included. No Blender, separate asset download, cloud account or API keys are needed to run it.

## Start on your computer

1. Install [Node.js 24 LTS](https://nodejs.org/) with npm. Use a current browser with hardware acceleration and WebGL 2.
2. Clone this private repository with your signed-in GitHub account, or extract its ZIP. Open the folder containing `package.json` in your editor.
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
- **Plan:** drag the floor to pan. The green staging mat is temporary parking for furniture, including the makeup table. Use **Furniture** to find hidden objects, show the mat again or select a piece and use **Locate**.
- **Layouts:** the main room starts with the Garden lounge layout. Preview 12 living-room or 10 bedroom proposals. Apply recalls missing items; Undo reverses the layout. A real fit conflict needs resolving first. Measurements are for planning, not construction.
- **Furniture style** and **Apartment style** are independent. Scroll the preview strips. Apply or Cancel, then try **Colors** and **Lighting**. The living-room rug is solid deep pile in every style.
- **Walk:** use WASD, arrows or onscreen buttons. Drag to look around. Choose a seat or bed and press E to rest or get up. V faces a window. The skyline is an artistic interpretation.
- **Designs → Save** replaces one slot in this browser profile at this exact address. Restore loads that slot. Saving does not create a GitHub file or sync to another device. **View → Render current view** makes a local PNG, not an editable design.

## Troubleshooting

| Symptom | What to do |
| --- | --- |
| `npm` not found / missing `package.json` | Reopen the terminal after installing Node. Run `node -v` and `npm -v` in the folder containing `package.json`. |
| Install fails | Internet access to your npm registry is needed for `npm ci`. Check connectivity and the npm error before retrying. The lockfile does not require a particular organization or registry. |
| `EADDRINUSE` | Another server may be running. Open the link first, or stop your earlier terminal with Ctrl+C. |
| Blank or stuck loading | Use the exact `127.0.0.1` URL above, not `localhost`, `file://` or a generic preview server. Check WebGL 2, reload, and look at the terminal and browser console. Confirm `assets/home.json` and `assets/home.bin.gz` exist. Keep the latter compressed. |
| Slow rendering | Enable hardware acceleration, close other graphics-heavy tabs or reduce the window size. The optional PNG render takes several passes. |
| Saved design missing | Use the same browser, profile, address and port. Private browsing and clearing site data can erase the save. |

## Keep it private

This repository contains a detailed apartment model. Keep it private. The server listens only on this computer. Do not publish the files, expose the server or share screenshots without permission.

Runtime: [Three.js](https://github.com/mrdoob/three.js) ([MIT](THREE-LICENSE.txt)). Optional browser review: [Playwright](https://github.com/microsoft/playwright) (Apache-2.0).
