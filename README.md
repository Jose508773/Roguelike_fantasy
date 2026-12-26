# Thornfall · Endless Wilds

Download and extract the entire project, then open **index.html** in a modern browser. Keep `src`, `assets` and `style.css` beside it. No install, server, account or internet connection is needed.

Move with WASD, arrows or a drag. Attack automatically and dash with Space, Shift or the Dash button. A dash follows your movement direction and briefly protects you. Choose a relic with 1–3. Press Escape to pause.

Hold a golden shrine for 2.2 seconds to earn a relic and eight seconds of double damage. Watch for rush lanes and rings. Each minute brings a change of scenery and another Hollow King.

## Editing the art

All artwork below is stored in transparent PNG sheets. Frames run left to right, top to bottom. Edit a cell in a pixel editor and reload the game. Frame names and dimensions are registered in `src/assets.js`. Keep the transparent padding so frame pivots stay aligned.

| Sheet | Cell size | Contents |
| --- | --- | --- |
| ![Knight](assets/hero.png) | 24 × 24 | Idle, windup, lunge, weapon and four strides |
| ![Enemies](assets/foes.png) | 24 × 24 | Creatures, animation poses, companion and feather |
| ![Relics](assets/relics.png) | 16 × 16 | Relic icons in upgrade order |
| ![Pickups](assets/loot.png) | 16 × 16 | Treasure, drops, mushroom and projectiles |
| ![Forest](assets/forest.png) | 32 × 48 | Seasonal trees and runestone |

## Code

The HTML loads classic scripts in order so the game works directly from disk. The shared run state is in `src/state.js`. Start at `src/main.js` for controls and the frame loop. The simulation calls separate combat, enemy and relic systems. World drawing, sprite animation, interface, rendering and audio have their own files.
