# Mitchel Jackson · Portfolio

A static Astro portfolio with Markdown and MDX case studies, a design gallery, and a native presentation viewer. The site uses self-hosted Instrument Serif and Manrope and requires no backend, keys, or paid services.

## Local development

Use Node 24 (see `.nvmrc`), then run:

```sh
npm ci
npm run dev
```

Open <http://localhost:4321/>. Run `npm run check` for content schema and TypeScript checks, `npm run build` to generate `dist/`, and `npm run preview` to serve that production build locally.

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

## Publishing after approval

1. Review employer-related text and obtain approval for imagery, case studies, claims and demos. Replace or remove development placeholders as appropriate.
2. Track this directory in Git and push to your chosen GitHub repository.
3. In Cloudflare Pages, connect the repository and choose the Astro preset. Use `npm run build` as the build command and `dist` as the output directory. Set `NODE_VERSION` to `24`.
4. Set `SITE_URL` to the final HTTPS origin for canonical URLs. The default `pages.dev` domain works with all root-relative routes. When adding a custom domain, update `SITE_URL` and rebuild.
5. To publish subsequent updates, review the changes locally, run `npm run check && npm run build`, then push to the connected branch.

No public deployment is configured in this phase.
