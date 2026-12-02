# Mitchel Jackson · Portfolio

A static Astro portfolio with Markdown and MDX case studies, a design gallery, and a native presentation viewer. The site uses self-hosted Instrument Serif and Manrope and requires no backend, keys, or paid services.

## Local development

Use Node 24 (see `.nvmrc`), then run:

```sh
npm ci
npm run dev
```

Open <http://localhost:4321/> on the computer running the dev server. If you're on Windows and PowerShell blocks the npm script shim, use `npm.cmd` in place of `npm`.

Run `npm run verify` before pushing. It runs Astro's content and TypeScript checks, then builds the site into `dist/`. Run `npm run preview` after verification to inspect the production build locally.

## Content and code

| Location | Purpose |
| --- | --- |
| `src/content/projects/` | Project metadata and case study copy |
| `src/content/presentations/` | Slide content in viewing order |
| `src/content/design/` | Gallery collections and artwork |
| `src/profile.ts` | Contact and résumé links |
| `src/pages/about.astro` | Biography and portrait |
| `src/content.config.ts` | Shared content schemas |
| `src/components/`, `src/layouts/`, `src/styles/` | Reusable UI and design rules |
| `public/images/` | Site images and future approved media |

### Projects and case studies

Add a Markdown or MDX file in `src/content/projects/`. Its filename becomes the stable URL under `/work/`. Copy the frontmatter from an existing project, assign a unique `order`, and set `featured: true` to show it on the homepage. The current layout is composed for three featured projects. Project metadata can include `timeframe`, verified `status` (`Completed`, `In development`, or `Concept`), `role` and `related` project slugs. Add a `cover` with `src` and descriptive `alt` to replace the geometric placeholder.

Use the description for the short overview and Markdown headings for the detailed story. Add only sections with approved material, such as context, problem, observations, objectives, constraints, strategy, iteration, decisions, implementation, solution, results, lessons and future opportunities. Use Markdown images or switch a file to MDX for semantic figures with captions, video with caption tracks, comparison layouts, annotated visuals or approved interactive components. Record verified metrics and approved quotations in the case study body. Import `Figure.astro` and `MediaGrid.astro` from `src/components/case-study/` for captioned imagery, comparisons or galleries. Pair before and after images with captions describing each state. Store optimized WebP or AVIF assets in `public/images/` and reference them with root-relative URLs such as `/images/example.webp`.

### Presentations

Add a JSON file to `src/content/presentations/` with the same slug as a project. Case study and Work links appear automatically. Copy the single development sample to see the format. Add, remove or reorder entries under `slides`. Keep each slide's `id` stable so existing hash links continue to work. Set `overview: false` to omit the slide picker and keep `development: true` while the content is a sample.

Choose a slide type from the schema. Use `text` for short body copy, `items` for observations, sequential steps or priorities, and `media` for image arrays with alternative text and optional captions. For comparison slides, put the before image first. Use captioned video or a compatible approved sandboxed embed through `demo`. The viewer supports arrow keys, touch swipes, shareable slide URLs and optional fullscreen through the browser.

### Design gallery

Add a Markdown or MDX file under `src/content/design/`. Set `title`, `category`, `format` (portrait, landscape or square) and `order`. The `images` array takes `src`, `alt` and optional `caption`. The first image becomes the cover. Add organization, date and a related project slug where appropriate. Use the body for the creative context and `featured: true` for the homepage preview. Empty collections show labeled placeholders.

### Personal information

Edit the About page to update the biography and replace the portrait placeholder with approved photography. Set `email`, `linkedin` and `resume` in `src/profile.ts` as each becomes available. Place the résumé PDF in `public/` and use its root-relative URL, for example `/mitchel-jackson-resume.pdf`.

## GitHub and Cloudflare Pages

Use a dedicated private GitHub repository and keep the complete source, assets and lockfile there. The static build is generated from the repository on each deployment.

### One-time setup

1. Create an empty private GitHub repository. From this project directory, connect it and push the existing `main` branch. Replace `OWNER/REPOSITORY` with the actual GitHub repository path.

   ```sh
   git remote add origin https://github.com/OWNER/REPOSITORY.git
   git push -u origin main
   ```

2. Review the site locally and approve content for publication before connecting Cloudflare Pages. Saving the Git integration can trigger the first public deployment, even when the GitHub repository is private.
3. In Cloudflare, go to **Workers & Pages**, create a **Pages** project, choose **Connect to Git**, and select the portfolio repository. Configure the project as follows.

   | Setting | Value |
   | --- | --- |
   | Production branch | `main` |
   | Root directory | Repository root (leave blank) |
   | Build command | `npm ci && npm run verify` |
   | Build output directory | `dist` |
   | Production environment variable | `NODE_VERSION=24` |
   | Production environment variable | `SKIP_DEPENDENCY_INSTALL=true` |
   | Production environment variable | `SITE_URL=https://YOUR-PROJECT.pages.dev` |

   `SKIP_DEPENDENCY_INSTALL` lets the build command install from the committed lockfile with `npm ci`. Set `SITE_URL` to the actual HTTPS origin for canonical URLs. You can change it and rebuild after adding a custom domain.
4. Keep automatic production deployments enabled for `main`. Under **Settings → Builds & deployments → Branch control**, turn off preview deployments for other branches unless you intentionally want shareable branch builds.

### Update the site

1. Pull the latest `main` and create a working branch.
2. Make and preview the changes locally, then run `npm run verify`.
3. Push the working branch to GitHub and open a pull request. Review content and assets before merging.
4. Merge into `main` when ready to publish. Cloudflare Pages runs the verification and static build and serves the result if the build succeeds. Check the deployment status and visit the production URL after the release.

No database, authentication service or deployment API token is required. Cloudflare's Git integration handles publishing.
