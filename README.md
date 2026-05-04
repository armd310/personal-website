# Personal portfolio website

Built with [Astro](https://astro.build/), TypeScript, and MDX. Deployed to Cloudflare Pages.

## Local development

Requires Node 20+ and pnpm.

```bash
pnpm install
pnpm dev          # http://localhost:4321
pnpm build        # production build to dist/
pnpm preview      # serve the production build
pnpm test         # vitest
pnpm lint         # eslint
pnpm format       # prettier write
```

## Adding a new project

1. Create `src/content/projects/<slug>.mdx`. The file name becomes the URL slug.
2. Add a directory `src/content/projects/<slug>-images/` and drop your hero image (and any
   inline images) there.
3. Fill in the frontmatter — see `sample-project.mdx` for a template that exercises every
   field.
4. Set `featured: true` if you want the project on the homepage (only the 3 most recent
   featured projects show).
5. Run `pnpm dev`. The build fails if frontmatter is invalid (missing `repo`, missing
   `heroAlt`, etc.) — this is intentional.
6. Commit and push. Cloudflare Pages auto-deploys on push to `main`.

## Frontmatter reference

| Field        | Type              | Required | Notes                                            |
| ------------ | ----------------- | -------- | ------------------------------------------------ |
| `title`      | string            | yes      |                                                  |
| `summary`    | string            | yes      | One-line, used on cards and as meta description  |
| `result`     | string            | no       | Headline metric. Omit for projects without one   |
| `date`       | date              | yes      | `YYYY-MM-DD`. Drives sort order                  |
| `featured`   | boolean           | no       | Default false. True → eligible for homepage      |
| `heroImage`  | image path        | yes      | Relative to the project file                     |
| `heroAlt`    | string            | yes      | Alt text — build fails if missing                |
| `heroLayout` | "wide" or "split" | no       | Default "split". Use "wide" for landscape charts |
| `tags`       | string[]          | no       | Content categories (forecasting, nlp, ...)       |
| `tools`      | string[]          | no       | Tech stack (Python, PyMC, ...)                   |
| `repo`       | url               | yes      | GitHub URL                                       |
| `notebook`   | url               | no       | Optional external link                           |

## Deployment

Connected to Cloudflare Pages. On push to `main`:

- GitHub Actions runs format/lint/test/build (this is the gate)
- Cloudflare Pages runs `pnpm build` and deploys `dist/`

## Stack

- Astro 4 + TypeScript + MDX
- Self-hosted variable fonts via `@fontsource-variable/*` (Fraunces, Inter, JetBrains Mono)
- Vitest, Prettier, ESLint, Lefthook
- Cloudflare Pages hosting
