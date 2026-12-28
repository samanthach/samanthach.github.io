# samanthach.github.io

Personal portfolio site for [Samantha Chu](https://samanthach.github.io), built with [Astro](https://astro.build) and styled with [Tailwind CSS](https://tailwindcss.com). The project is based on the [Dante](https://github.com/JustGoodUI/dante-astro-theme) Astro theme.

**Live site:** https://samanthach.github.io

## Tech stack

| Layer | Tools |
| --- | --- |
| Framework | [Astro](https://astro.build) 4.x |
| Styling | Tailwind CSS, `@tailwindcss/typography` |
| Content | Astro Content Collections (Markdown / MDX) |
| Integrations | MDX, RSS, sitemap |
| Hosting | [GitHub Pages](https://pages.github.com/) (`gh-pages` branch) |

## Project structure

```
├── public/              # Static assets copied as-is into the build (favicon, images)
├── src/
│   ├── components/      # Astro UI components (Nav, Footer, Hero, etc.)
│   ├── content/         # Markdown content (blog, projects, pages)
│   ├── data/            # Site-wide config (title, social links)
│   ├── layouts/         # Page layouts
│   ├── pages/           # File-based routes
│   ├── styles/          # Global CSS
│   └── utils/           # Helpers
├── astro.config.mjs     # Astro config (site URL, integrations, `outDir: dist`)
├── tailwind.config.cjs
└── package.json         # Scripts including build & deploy
```

**Key files for customization:**

- `src/pages/index.astro` — Home page copy
- `src/data/site-config.ts` — Site metadata and social links
- `src/content/` — Blog posts, projects, and static pages (About, Contact, etc.)
- `astro.config.mjs` — Production site URL (`site: 'https://samanthach.github.io'`)

## Prerequisites

- [Node.js](https://nodejs.org/) 18+ (LTS recommended)
- [npm](https://www.npmjs.com/) (ships with Node)
- Git, with push access to [samanthach/samanthach.github.io](https://github.com/samanthach/samanthach.github.io)

## Local development

1. **Clone the repository**

   ```bash
   git clone https://github.com/samanthach/samanthach.github.io.git
   cd samanthach.github.io
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the dev server**

   ```bash
   npm run dev
   ```

   Open http://localhost:4321. The dev server reloads when you edit files.

4. **Preview a production build locally (optional)**

   ```bash
   npm run build
   npm run preview
   ```

## Deploying to GitHub Pages

This site uses the **`gh-pages` branch** as the published artifact. Source code lives on **`main`**; only the built static files in `dist/` are pushed to **`gh-pages`**.

GitHub Pages should be configured in the repository settings as:

- **Source:** Deploy from a branch
- **Branch:** `gh-pages` / `/ (root)`

### Official deploy workflow

All work happens on `main`. When you are ready to publish:

1. **Sync with remote (recommended)**

   ```bash
   git checkout main
   git pull origin main
   ```

2. **Commit and push source changes (optional but recommended)**

   Keep `main` up to date so the repo reflects what you deployed:

   ```bash
   git add .
   git commit -m "Describe your changes"
   git push origin main
   ```

3. **Build and deploy**

   ```bash
   npm run deploy
   ```

   This runs, in order:

   - `predeploy` → `npm run build` — Astro builds the site into `dist/`
   - `postbuild` → creates `dist/.nojekyll` (required so GitHub does not run Jekyll and ignore paths like `_astro/`)
   - `deploy` → `gh-pages -d dist` — pushes the contents of `dist/` to the `gh-pages` branch

4. **Confirm success**

   You should see `Published` at the end of the command. Changes are usually live within a minute or two at https://samanthach.github.io.

### What `npm run deploy` does not do

- It does **not** push commits to `main`. Push source separately if you want it backed up on GitHub.
- It **overwrites** the `gh-pages` branch with the current `dist/` output. Do not edit `gh-pages` by hand except for rare fixes (see troubleshooting).

### Fresh clone / stale `gh-pages` branch locally

If you have an old local `gh-pages` branch, remove it before deploying. Deploy only needs `main` locally:

```bash
git checkout main
git branch -D gh-pages   # safe if branch exists; ignore error if it does not
git pull origin main
npm run deploy
```

## Troubleshooting

### `.nojekyll` missing on the live site

The build should add this automatically (`postbuild` in `package.json`). If assets under `_astro/` fail to load, add `.nojekyll` at the root of `gh-pages`:

```bash
git fetch origin gh-pages
git checkout gh-pages
touch .nojekyll
git add .nojekyll
git commit -m "Add .nojekyll to root of gh-pages"
git push origin gh-pages
git checkout main
```

Prefer fixing this via `npm run deploy` so the file is included in every release.

### `gh-pages` push rejected (fetch first)

`gh-pages` on the remote was updated (e.g. by another machine or `npm run deploy`) and your local branch is behind. Do not force-push. Deploy again from `main`:

```bash
git checkout main
git branch -D gh-pages
npm run deploy
```

### GitHub Actions workflow (`.github/workflows/static.yml`)

A workflow exists that deploys on push to `main`, but it uploads the **repository root** without running `npm run build`. **The supported production path is `npm run deploy` to the `gh-pages` branch**, which matches how the live site is built today. If you want CI-based deploys later, the workflow should install Node, run `npm ci && npm run build`, and upload the `dist/` folder as the Pages artifact.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Astro dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run deploy` | Build and publish `dist/` to `gh-pages` |

## License

See [LICENSE](./LICENSE).
