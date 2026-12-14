# Citlalli Villanueva — Portfolio

Portfolio site for citlallivillanueva.com, built from the Figma mockup
(Home/Work, one page per project, About + Contact).

Stack: Vite, React 18, TypeScript, Tailwind CSS, React Router. The project is
connected to Lovable, so pushes here show up there and Lovable can still deploy it.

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
  components/site/        Layout, Header (+ mobile menu), NavLinks, Footer, ProjectCard
  pages/                  Home (/), Project (/work/:slug), About (/about), NotFound
  hooks/use-page-title.ts sets the browser tab title per page
  index.css               base styles, .label and .display-xl text styles
tailwind.config.ts        palette (paper, ink, muted-ink, line, accent) and fonts
```

To add a project, add its photos to `src/assets/work/` and a new entry to
`src/data/projects.ts`. The home grid, its page and the "Next project" link update
on their own.

Fonts: Cormorant Garamond (titles), Archivo (text), IBM Plex Mono (labels).
Accent `#E8492B` is for large marks; small text uses `accent-ink` `#C93A1F`
so it passes WCAG AA contrast on the paper background.
