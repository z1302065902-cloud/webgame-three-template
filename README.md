# webgame-three-template

Minimal **Vite + Three.js** starter for browser games in this pipeline.

## Includes

- `public/assets/**` layout (`webgame-asset-pack`)
- GLB load with timeout + procedural fallback
- Paywall URL stubs (`src/pay.js`)
- Cursor rule `.cursor/rules/threejs-webgame.mdc`
- GitHub Pages workflow

## Use

```bash
git clone https://github.com/z1302065902-cloud/webgame-three-template.git my-game
cd my-game
npm i
npm run dev
```

Copy meshes into `public/assets/3d/...` (or from `game-asset-bank`), list them in `MANIFEST.json`.

Factory: after `phase-gdd`, `phase-assets` scaffolds this layout into `~/.game-factory/games/<name>`.
