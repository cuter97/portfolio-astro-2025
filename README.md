# Portfolio

Personal portfolio of Agustin Castets, designer and full stack developer. A static, bilingual site built with Astro and Tailwind CSS.

**Live site:** [agustincastets.vercel.app](https://agustincastets.vercel.app)

## Features

- English and Spanish, with one URL per language (`/en`, `/es`)
- Light and dark theme that follows the system and remembers the visitor's choice
- Persistent sidebar on desktop and a menu bar with a full-screen panel on small screens
- Project pages written in MDX, with category filters and one or two column views
- Page transitions, an intro loader on the first visit of each tab, and image skeletons with fade in
- SEO: canonical and `hreflang` links, sitemap, `robots.txt`, share images and structured data
- Support for reduced motion and keyboard navigation

## Tech stack

- [Astro](https://astro.build/) with [MDX](https://mdxjs.com/) and content collections
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vercel](https://vercel.com/) adapter

There is no UI framework or component library: every component is an `.astro` file with small client scripts.

## Getting started

Requires Node.js 24.12 or higher and [pnpm](https://pnpm.io/).

```bash
pnpm install
pnpm dev
```

The site runs at `http://localhost:4321`.

| Command             | Action                                     |
| ------------------- | ------------------------------------------ |
| `pnpm dev`          | Start the development server               |
| `pnpm build`        | Build the site for production              |
| `pnpm typecheck`    | Check types in `.astro` and `.ts` files    |
| `pnpm lint`         | Run ESLint (`pnpm lint:fix` to fix)        |
| `pnpm format`       | Format every file with Prettier            |
| `pnpm format:check` | Check the formatting without writing files |

## Project structure

```
├── public/                 Favicon and touch icon
├── src/
│   ├── assets/             Images, project covers and share images
│   ├── components/
│   │   ├── common/         Head, icons, images and preferences script
│   │   ├── sections/       Sections of the home, about and projects pages
│   │   └── ui/             Reusable interface components and sidebar
│   ├── config/             Featured projects, categories, partners, socials, about data
│   ├── content/            Projects, skills, experiences, education, certifications
│   ├── i18n/               Translations and locale helpers
│   ├── icons/              SVG icons
│   ├── layouts/            Base layout
│   ├── lib/                Constants, content queries, structured data, utilities
│   ├── pages/              Routes
│   ├── styles/             Theme, base styles and custom utilities
│   ├── content.config.ts   Content schemas
│   └── middleware.ts       Sets the locale from the URL
└── astro.config.mjs        Site URL, fonts, integrations and adapter
```

## Content

Content lives in `src/content/<collection>/<locale>/` and is validated by `src/content.config.ts`. Every entry needs a version in each language, **with the same file name** in `en` and `es`.

### Projects

One MDX file per project. The file name is the URL slug.

```mdx
---
title: Catbrew
description: Short summary used on the cards and as the page description.
tags:
  - astro
pageTags:
  - astro
  - tailwind
descriptionTags:
  - One line highlight.
lang: en
date: 2026-11-29
category: business
demoLink: https://example.com
githubLink: https://github.com/user/repo
partner: altipla
cover:
  src: ../../../assets/projects/catbrew.webp
  alt: Screenshot of the Catbrew website
---

Project write-up in Markdown.
```

- `pageTags` are the technologies shown on the site. Each one must match a file name in `src/content/skills/<locale>/`.
- `category` is one of the values in `src/config/projects.data.ts`: `hotel`, `studio`, `business` or `app`.
- `cover` is optional, but **projects without a cover are not published**: they have no page and are not listed. It is also used as the share image.
- `demoLink`, `githubLink` and `partner` are optional. Partners are defined in `src/config/partners.data.ts`.
- `tags` and `descriptionTags` are required by the schema but are not displayed.

To change the projects on the home page, edit `featuredProjects` in `src/config/projects.data.ts`.

### Skills

```json
{
  "skill": "Astro",
  "description": "Text shown in the skill card.",
  "release": "Released in August 2022",
  "icon": "astro",
  "feed": true,
  "lang": "en"
}
```

- `icon` must match an SVG in `src/icons/skills/`.
- `feed` shows the skill in the sidebar.

### Experiences, education and certifications

These are JSON files in `experiences`, `university` and `certifications`. See the existing entries and `src/content.config.ts` for their fields.

## Customization

| What                              | Where                                 |
| --------------------------------- | ------------------------------------- |
| Name, email and links             | `src/lib/const.ts`                    |
| Interface texts                   | `src/i18n/en.ts` and `src/i18n/es.ts` |
| Colors, type scale and spacing    | `src/styles/global.css`               |
| Custom utilities                  | `src/styles/utilities.css`            |
| Fonts and site URL                | `astro.config.mjs`                    |
| Timeline, skill areas and hobbies | `src/config/about.data.ts`            |
| Intro loader                      | `src/components/ui/Loader.astro`      |

Translation keys are typed: a key added to `en.ts` must also exist in `es.ts`.

## SEO

- `src/components/common/BaseHead.astro` builds the title, description, canonical, language alternates and share tags of every page.
- `src/lib/schema.ts` builds the structured data for the person, the site and each project.
- Pages without a cover use `src/assets/share-en.png` or `src/assets/share-es.png` as the share image (1200 × 630).
- The sitemap, `robots.txt` and canonical links use the `site` value in `astro.config.mjs`. Update it if the domain changes.

## Deployment

The site is configured for Vercel. To host it elsewhere, replace the adapter in `astro.config.mjs` with the [one for your platform](https://docs.astro.build/en/guides/on-demand-rendering/).

## License

[MIT](LICENSE)
