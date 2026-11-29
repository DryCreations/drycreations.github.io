# drycreations.github.io

Hayden Mankin's personal site and blog: https://drycreations.github.io

SvelteKit 3 and Vite 8, built as a static site and deployed to GitHub Pages on every push to `main`.

## Run it

Needs Node 22.17 or newer (the repo's `.node-version` asks for 24; `fnm use` or `nvm use 24` picks it up).

```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # static site in build/
```

## Write a post

```bash
npm run new-post -- "My post title"
```

That creates `src/routes/blog/my-post-title/+page.md`. Fill in the frontmatter and write Markdown below it.

| Field               | What it is                                                                           |
| ------------------- | ------------------------------------------------------------------------------------ |
| `title`             | Post title                                                                           |
| `date`              | `YYYY-MM-DD`. Posts are sorted by it                                                 |
| `categories`        | List of labels shown as tags                                                         |
| `excerpt`           | One sentence for the blog list and link previews                                     |
| `image`, `imageAlt` | Optional cover image, a path under `static/` such as `/blog/my-post-title/cover.jpg` |

- Images for a post go in `static/blog/<post-folder>/` and are linked as `/blog/<post-folder>/name.jpg`.
- Posts are Markdown with Svelte allowed (mdsvex 1), so a post can import and use components.
- mdsvex 1 has its own Markdown flavour: `*bold*` uses one asterisk and `_italic_` uses underscores; a line break is a backslash at the end of the line; tables need their outer `|` bars.
- Write `\{` for a literal curly brace outside code, since braces are Svelte expressions.

## Add a project

```bash
npm run new-project -- "My project"
```

That creates `src/routes/projects/my-project/+page.md`. Projects work like posts: one folder each, frontmatter on top (with `template: project`), optional Markdown below, images in `static/projects/<folder>/`.

| Field    | What it is                                                                                |
| -------- | ----------------------------------------------------------------------------------------- |
| `kind`   | The group it is listed under (Games, Generative art, Teaching, Tools, or a new one)       |
| `order`  | Position in the list, lowest first                                                        |
| `blurb`  | One sentence                                                                              |
| `status` | Optional label such as "Demo out"                                                         |
| `links`  | List of `{ "label": "...", "href": "..." }`; the first is the main button                 |
| `cover`  | Optional `{ "src", "alt", "width", "height" }`, shown on the list and in link previews    |
| `shots`  | Optional list of screenshots in the same shape as `cover`                                 |
| `tag`    | Optional. Posts with this category are listed on the project page (defaults to the title) |

## Widgets in posts

Posts can use these by importing them in a `<script>` block at the top of the Markdown file.

| Widget       | Import                           | What it does                                                                                                                                                              |
| ------------ | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `P5Canvas`   | `#lib/widgets/P5Canvas.svelte`   | A p5 sketch inline. Props: `id`, `sketch`, `ratio`                                                                                                                        |
| `Playground` | `#lib/widgets/Playground.svelte` | A p5 sketch with sliders, checkboxes and colour pickers, plus Restart and Save PNG. Props: `sketch`, `controls`, `title`, `ratio`. The file has a full example at the top |
| `Embed`      | `#lib/widgets/Embed.svelte`      | A standalone page (a sketch or tool under `static/`, or another site) that loads when the reader presses Run. Props: `src`, `title`, `ratio`                              |

Give widgets a `ratio` (width / height) so their space is reserved before they load.

Optional frontmatter: `sketch` (a name from `src/lib/sketches/index.js`, shown as a banner when the post has no cover image), `original` (where a post first appeared; also sets the canonical link) and `also` (another place it is published).

## Change other things

| What                                                 | Where                                                                                                   |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Bio, about text, navigation, links                   | `src/lib/site.js`                                                                                       |
| Writing published elsewhere (shown in the blog list) | `published` in `src/lib/site.js`                                                                        |
| Gallery pieces                                       | `src/lib/art.js` (title, year, note, linked post); images in `static/art/thumb/` and `static/art/full/` |
| Photos                                               | drop files in `src/lib/photos/`                                                                         |
| Colours, fonts, spacing                              | `src/app.css`                                                                                           |
| Logo files                                           | `static/brand/`                                                                                         |
| Home and footer sketches                             | `src/lib/sketches/`; the footer's list is in `src/lib/Footer.svelte`                                    |

The theme follows the DryCreations design system. Light and dark follow the visitor's system setting until they use the switch in the header.

## Where things came from

- The 2019 to 2021 posts were moved over from the old Netlify blog; the Liberty Run devlogs from itch.io; one post from dev.to; the p5 demo from `svelte-kit-blog`.
- The gallery pieces are from that blog's gallery.
- `static/sketches/voronoi/` is a copy of the `chalkdust-voronoi` repo.
- The layout follows the old `svelte-kit-blog` template.
