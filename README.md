# Shamitha Nimantha — Portfolio

A responsive personal portfolio built with React, TypeScript, Vite, and Three.js via React Three Fiber.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, then preview it with `npm run preview`.

## Personalize

Update the profile, project links, descriptions, and toolkit in [`src/data.ts`](./src/data.ts). The 3D hero scene is in [`src/Scene.tsx`](./src/Scene.tsx), and the layout and responsive styles are in [`src/App.tsx`](./src/App.tsx) and [`src/styles.css`](./src/styles.css).

## Deploy to GitHub Pages

The workflow in [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) builds and deploys the site whenever changes are pushed to `main`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions** if it is not already selected.

The deployed site will be available at:

`https://shamithan.github.io/shamitha-portfolio/`
