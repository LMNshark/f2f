# Friction to Flow

A work-related website and portfolio, built with [Astro](https://astro.build).

## Where to change things

| To change | Edit |
| --- | --- |
| Words on the home page | `src/content/home.yaml` |
| Email, location, menu links | `src/content/site.yaml` |
| Colors, fonts, spacing | the top of `src/styles/global.css` |
| Which sections appear, and their order | `src/pages/index.astro` |
| The layout of one section | its file in `src/components/` |
| The portrait | replace `src/assets/portrait.jpg` |

In headings, wrap words in `*asterisks*` for the italic color emphasis.

## Commands

Needs Node 22.23.4 or newer.

- `npm install`: first-time setup
- `npm run dev`: preview at http://localhost:4321, updating as you edit
- `npm run build`: create the finished site in `dist/`
