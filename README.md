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

## Shop forms (Supabase + Resend)

`/shop` has a drop sign-up and a custom-order form. They post to the Vercel
functions in `api/`:

| Function | What it does |
| --- | --- |
| `POST /api/shop` | Saves sign-ups (`drop_signups`) and custom orders (`custom_orders`) in Supabase; emails each custom order to `SHOP_OWNER_EMAIL` with Resend. |
| `POST /api/announce` | Emails everyone still subscribed about a new drop. Needs `Authorization: Bearer $SHOP_ADMIN_TOKEN`. |
| `GET /api/unsubscribe?token=…` | One-click unsubscribe link included in every drop email. |

Until the env vars are set (and in local `vite` dev, where `api/` doesn't run),
the forms open a pre-filled email to Citlalli instead.

### Setup

1. **Supabase:** create a project, open the SQL editor and run
   `supabase/migrations/20261214000000_shop.sql`. Copy the project URL and the
   `service_role` key (Settings → API).
2. **Resend:** create an API key. To email customers, verify the domain
   (citlallivillanueva.com) under Domains and use an address on it as `RESEND_FROM`;
   without a verified domain Resend only delivers to your own account email.
3. **Vercel:** add the variables from `.env.example` under Project → Settings →
   Environment Variables, then redeploy.

### Announcing a drop

```bash
# Test first: only SHOP_OWNER_EMAIL gets it
curl -X POST https://citlallivillanueva.com/api/announce \
  -H "Authorization: Bearer $SHOP_ADMIN_TOKEN" -H "Content-Type: application/json" \
  -d '{"subject":"New drop is live","message":"The winter collection is out now.","test":true}'
# Then drop "test" to send it to the whole list. "link" defaults to SITE_URL/shop.
```

Sign-ups and orders can be read and updated in the Supabase table editor
(`custom_orders.status`: new, replied, in_progress, done, declined).
