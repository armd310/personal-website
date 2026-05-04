# Personal Portfolio Website — Design Spec

**Date:** 2026-05-03
**Author:** Alex David
**Status:** Approved for planning

---

## 1. Goal

A personal portfolio website that showcases data-science and ML projects to a primary audience of recruiters and hiring managers. Each project includes a write-up, key code snippets inline, and a link to the full repo or notebook. The site must be easy to extend with new projects over time.

## 2. Audience and tone

- **Primary audience:** recruiters and hiring managers.
- **Tone implications:** skimmable, polished, impact-forward. Each project card surfaces a headline result so a recruiter can grasp the win in 1–2 seconds. Technical depth is available on click but never blocks the skim.

## 3. Scope

**In scope (MVP):**

- Project portfolio with 6–12 projects (extensible — content is added one Markdown file at a time).
- Pages: home, projects index, project detail, about, skills, resume, contact, 404.
- Static visualizations (PNG/SVG exported from Python/R notebooks).
- Per-project write-up with inline code snippets and link out to repo and (optionally) notebook.
- Cloudflare Pages deployment, default `*.pages.dev` URL, custom domain pointed later.

**Out of scope (deferred for now):**

- Blog (`/blog/`) — structurally accommodated, not built.
- Unindexed `/private/` section for personal pages (e.g. wedding invitations) — same.
- Interactive embedded visualizations (Plotly, Bokeh, etc.).
- Light mode toggle.
- Custom domain registration and DNS — added when the user is ready.

## 4. Tech stack

- **Framework:** Astro (TypeScript, MDX integration).
- **Hosting:** Cloudflare Pages (free tier, GitHub integration, global CDN).
- **Domain:** none yet; suggested options include `alexrmdavid.com` or `alexrmdavid.dev`. Register through Cloudflare Registrar to keep DNS in one place.
- **Repo:** GitHub, public.
- **Package manager:** pnpm.
- **Node:** 20+.
- **Tooling:** Prettier, ESLint with Astro plugins, pre-commit hook (lefthook or simple-git-hooks) for format + lint.
- **CI:** GitHub Actions for build check on PRs. Cloudflare Pages handles deploy on push to `main`.
- **Analytics:** Cloudflare Web Analytics (no cookies, no banner required).

## 5. Visual design

**Palette (deep / moody):**

| Token                 | Value     | Use                            |
| --------------------- | --------- | ------------------------------ |
| `--color-bg`          | `#14171d` | Page background                |
| `--color-bg-elevated` | `#1b1f27` | Cards, callouts, code blocks   |
| `--color-border`      | `#252a35` | Card and divider borders       |
| `--color-text`        | `#e8e3d8` | Body text on dark              |
| `--color-text-muted`  | `#a39888` | Secondary text                 |
| `--color-text-faint`  | `#6e655a` | Tertiary text, footer          |
| `--color-accent`      | `#d4a85a` | Amber accent, headlines, links |
| `--color-accent-soft` | `#8a7a5a` | Mono labels, muted accent      |

**Typography:**

| Token            | Family           | Use                                    |
| ---------------- | ---------------- | -------------------------------------- |
| `--font-display` | Fraunces (serif) | Hero, page titles, project titles      |
| `--font-body`    | Inter            | Body text, navigation, UI              |
| `--font-mono`    | JetBrains Mono   | Labels, breadcrumbs, code blocks, tags |

Fonts are self-hosted in `public/fonts/` (no Google Fonts CDN — faster, no third-party privacy footgun).

**Accessibility:** Color contrast must meet WCAG AA on the chosen palette. All images require `alt` text in frontmatter; build fails if missing.

## 6. Site map

```
/                          → Home
/projects/                 → Projects index (filterable grid)
/projects/<slug>/          → Project detail
/about/                    → About / bio
/skills/                   → Skills & tech stack
/resume/                   → Resume rendered as HTML + PDF download
/contact/                  → Contact info and links
/404/                      → Custom 404

# Reserved (folder convention only, not built in MVP):
/blog/, /blog/<slug>/      → Future blog
/private/<slug>/           → Future unindexed pages, no nav links, robots-blocked
```

**Top nav (all pages):** Projects · About · Skills · Resume · Contact

## 7. Content model

Each project is one MDX file at `src/content/projects/<slug>.mdx`. Frontmatter is validated by a Zod schema in `src/content/config.ts`. Schema:

```yaml
---
title: string                          # required
slug: string                           # required, used in URL
summary: string                        # required, one-liner for cards
result: string | undefined             # optional headline metric ("↓ 18% MAPE")
date: Date                             # required, used for sorting
featured: boolean                      # default false; true = appears on homepage
heroImage: image                       # required, relative path; Astro auto-optimizes
heroAlt: string                        # required (a11y)
heroLayout: "wide" | "split"           # default "split"
tags: string[]                         # content categories (forecasting, nlp, causal)
tools: string[]                        # tech stack (Python, PyMC, SQL)
repo: string                           # required, GitHub URL
notebook: string | undefined           # optional external link
---

# Body content here as MDX:
# - prose
# - inline code blocks
# - additional images
# - optional custom components
```

**Behavior when `result` is omitted:** card layout falls back to showing an extra line of `summary` or the `tools` row in the headline slot, keeping vertical balance.

**`tags` vs `tools`:** tags are content-domain categories; tools are tech stack. They display differently and let recruiters filter on either axis.

## 8. Page anatomy

### Homepage (`/`)

- Top nav.
- Hero: mono kicker line (e.g. "Data Scientist · Toronto"), serif name + 1–3 line positioning statement, two CTAs (primary "See projects", secondary "About me").
- "Featured projects" section: 3 project cards in a row (sourced from frontmatter `featured: true`, capped at 3).
- Footer: copyright, social links (GitHub, LinkedIn, email).

### Projects index (`/projects/`)

- Page header.
- Card grid (3 columns desktop, 2 tablet, 1 mobile). Cards sorted by `date` descending.
- No filtering in MVP — project count is too small to justify it. Add later if/when the count grows.

### Project detail (`/projects/<slug>/`)

- Top nav, breadcrumb (`~/projects / <slug>`).
- Title (serif), meta row (date · tags · repo/notebook links).
- Amber-bordered summary callout containing the one-line summary with `result` bolded in amber when present.
- Hero image rendered via `ProjectHero.astro`, branching on `heroLayout`:
  - `"wide"` — image spans content width, max-height ~50vh. Best for landscape charts.
  - `"split"` — two-column grid: image on the left (max-height ~50vh, respects natural aspect ratio), headline metric + summary stack on the right. Default; handles square, tall, and portrait charts gracefully.
- MDX body content with prose, inline code blocks, additional images. Inline images respect natural aspect ratio with a sensible max-width.
- Sidebar (sticky on desktop): table of contents auto-generated from `h2`s, plus a "Tools" list from frontmatter.
- Footer with prev/next project navigation.

### About, Skills, Resume, Contact

- Standard pages using `BaseLayout.astro` with `PageHeader.astro` (serif title + subtitle).
- Resume page in MVP is a placeholder shell with a "Download PDF" button pointing to `resume.pdf` in `/public/`. The user populates the rendered HTML resume content post-launch.
- Skills page presents grouped tech-stack badges (e.g. Languages, ML/Stats, Data tools, Visualization).

### 404

- Same shell, friendly copy, links back to home and projects.

## 9. Component & file architecture

```
src/
├── content/
│   ├── config.ts                    # Zod schema for projects collection
│   └── projects/
│       └── *.mdx                    # one file per project
├── components/
│   ├── Nav.astro
│   ├── Footer.astro
│   ├── ProjectCard.astro            # used on home + /projects/
│   ├── ProjectHero.astro            # branches on heroLayout
│   ├── ProjectMeta.astro            # date · tags · repo/notebook row
│   ├── TagPill.astro
│   ├── CodeBlock.astro              # styled, optional caption + copy button
│   └── PageHeader.astro
├── layouts/
│   ├── BaseLayout.astro             # html shell, fonts, tokens, nav, footer
│   └── ProjectLayout.astro          # extends BaseLayout, breadcrumb + prev/next
├── pages/
│   ├── index.astro
│   ├── projects/
│   │   ├── index.astro
│   │   └── [...slug].astro
│   ├── about.astro
│   ├── skills.astro
│   ├── resume.astro
│   ├── contact.astro
│   └── 404.astro
├── styles/
│   ├── tokens.css                   # CSS custom properties for colors, type, spacing
│   └── prose.css                    # MDX body content styling
└── public/
    ├── fonts/                       # self-hosted Fraunces, Inter, JetBrains Mono
    ├── resume.pdf                   # downloadable PDF
    ├── og-image.png                 # default social share preview
    └── robots.txt
```

**Boundaries:** the only component branching on layout is `ProjectHero.astro`. All other components are single-purpose. The site has zero JavaScript framework runtime — Astro compiles to static HTML/CSS.

## 10. SEO and social

- Per-page `<title>` and `<meta name="description">`.
- Project pages emit Open Graph tags from frontmatter: `og:title` from `title`, `og:description` from `summary`, `og:image` from `heroImage`.
- Sitemap auto-generated by `@astrojs/sitemap`.
- `robots.txt` allows all in `/`, disallows `/private/`.

## 11. Performance budget

- Lighthouse score >95 on home, projects index, and project detail pages.
- Largest Contentful Paint <1.5s on the homepage on a fast 3G simulation.
- All images served via Astro's image optimization (multiple sizes, modern formats, lazy-loaded below the fold).

## 12. MVP ship list

The first deploy includes:

1. Astro project scaffolded with TypeScript and MDX.
2. Design tokens, base layout, self-hosted fonts, Nav, Footer.
3. All 7 pages listed in §6 (home, projects index, about, skills, resume, contact, 404).
4. All components listed in §9.
5. **One sample project** at `/projects/sample-project/` with placeholder content that exercises both hero layouts, code blocks, and inline images. This validates the schema and serves as a template.
6. Placeholder `resume.pdf` in `/public/`.
7. Default `og-image.png`.
8. `robots.txt` and auto-generated sitemap.
9. GitHub repository (public), connected to Cloudflare Pages, live at `*.pages.dev`.

## 13. Out-of-MVP roadmap (no work now)

- Real project content authored over time, one MDX file per project.
- Custom domain registration and DNS pointing.
- Blog (`/blog/`) — content collection + index page + post template.
- `/private/<slug>/` pages — folder convention, `noindex` meta, removed from nav and sitemap.
- Optional: light mode toggle (only if it adds value).

## 14. Risks and open questions

- **Social/preview image quality:** `og-image.png` should look good when shared on LinkedIn. May want a per-project OG variant later.
