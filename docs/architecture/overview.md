# Architecture Overview

## Runtime flow

`main.js` creates the game and connects browser UI controls to the engine.

`engine/game.js` coordinates the render loop, camera and simulation clock.

`rendering/renderer.js` owns Canvas drawing. `rendering/camera.js` owns camera position, zoom and pointer gestures.

The simulation clock is deliberately independent of rendering. Future simulation systems will be updated by a scheduler rather than placed directly inside drawing code.

## Dependency direction

- UI may call public engine APIs.
- Engine coordinates simulation and rendering.
- Rendering reads world state but must not mutate simulation state.
- Simulation must not depend on Canvas or DOM APIs.
- Storage will serialize world data, not renderer objects.
- Shared utilities must remain generic and dependency-light.

## Planned expansion

Future modules will be added only when their milestone begins. The directory architecture in the approved blueprint remains the target, but modules should not be created as empty placeholders.
