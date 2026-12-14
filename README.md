# Citlalli Villanueva — Portfolio

Site for citlallivillanueva.com:

- `/` is the original one-page presentation (v1.0), with a link to the portfolio.
- `/portfolio` is the portfolio built from the Figma mockup: work grid, a cursor-trail photo gallery,
  project pages laid out like the original Squarespace portfolio (hero, masonry, carousels, videos;
  see `src/data/project-blocks.ts`),
  `/portfolio/work/:slug` for each project, and `/portfolio/about` (About + Contact).
- `/shop` is a coming-soon page for the KnittedbyCitlalli shop (links to Instagram)
  until the real store is built.

Stack: Vite, React 18, TypeScript, Tailwind CSS, React Router. Deployed on Vercel
(`vercel.json` sends every route to `index.html`).

## Run it

```sh
npm install
npm run dev      # http://localhost:8080
npm run build    # production build in dist/
```

## Where things are

```
src/
  data/projects.ts        the 4 projects: text, meta, cover and gallery images
  assets/work/            project and About photos (JPEG, max 2000px)
  components/presentation/ the v1.0 sections shown at / (Navigation, Hero, Experience, About, Contact)
  components/site/        portfolio Layout, Header (+ mobile menu), NavLinks, Footer, ProjectCard
  pages/                  Presentation (/), Shop (/shop), Home (/portfolio), Project, About, NotFound
  hooks/use-page-title.ts sets the browser tab title per page
  index.css               base styles, .label/.display-xl, and the .presentation theme scope
tailwind.config.ts        palette (paper, ink, muted-ink, line, accent) and fonts
```

To add a project, add its photos to `src/assets/work/` and a new entry to
`src/data/projects.ts`. The home grid, its page and the "Next project" link update
on their own.

Fonts: Cormorant Garamond (titles), Archivo (text), IBM Plex Mono (labels).
Colors match the presentation page at `/` (warm off-white, near-black, grey, taupe).
The accent is a deep taupe `#7A6B5C` so it passes WCAG AA contrast as text.
