# Friction to Flow

A work-related website and portfolio, built with [Astro](https://astro.build).

## Where to change things

| To change | Edit |
| --- | --- |
| Words on the home page | `src/content/home.yaml` |
| A case study | its file in `src/content/work/` |
| Email, location, menu links | `src/content/site.yaml` |
| Colors, fonts, spacing | the top of `src/styles/global.css` |
| Which sections appear, and their order | `src/pages/index.astro` |
| The layout of one section | its file in `src/components/` |
| The portrait | replace `src/assets/portrait.jpg` |

In headings, wrap words in `*asterisks*` for the italic color emphasis.

## Case studies

Each case study is one Markdown file in `src/content/work/`. The top of the
file sets its title, summary, cover picture, position (`order`) and whether it
appears on the home page (`featured`). To add one, copy an existing file; its
file name becomes the web address.

Pictures live in `src/assets/work/<case study>/`. In the text:

- `![Description](path)` adds a picture. Always write a description.
- `*Caption*` on the line straight after a picture becomes its caption.
- Pictures on consecutive lines sit side by side.

## Publishing

Netlify publishes the site whenever the `main` branch changes. Its settings,
including redirects from the old WordPress addresses, are in `netlify.toml`.

## Contact form

Netlify collects the messages. In the Netlify project, turn on form detection
under Forms, then add an email notification to be told about new messages.
The labels and thank-you text are in `src/content/home.yaml`.

## Commands

Needs Node 22.23.4 or newer.

- `npm install`: first-time setup
- `npm run dev`: preview at http://localhost:4321, updating as you edit
- `npm run build`: create the finished site in `dist/`
