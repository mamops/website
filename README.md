# mamops.com

Marketing site for Mamops — static Next.js export, deployed to GitHub Pages (`mamops.com`).

## Develop

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

Output is written to `out/`. The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and publishes that folder.

## Structure

- `src/app/` — pages (home, about, work, contact)
- `src/components/` — `brand/`, `layout/`, `team/`, `work/`, `ui/`
- `public/` — deploy assets only (favicons, redirects, work preview)
- `legacy/` — unused reference material (not shipped)