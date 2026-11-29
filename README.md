# drycreations.github.io

Hayden Mankin's personal site and blog: https://drycreations.github.io

SvelteKit, built as a static site and deployed to GitHub Pages on every push to `main`.

## Run it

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
- Posts are Markdown with Svelte allowed (MDsveX), so a post can import and use components.
- In post text, write `&#123;` and `&#125;` for literal curly braces outside code blocks.

## Change other things

| What                                                 | Where                                                                                                |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Bio, about text, navigation, links, project list     | `src/lib/site.js`                                                                                    |
| Writing published elsewhere (shown in the blog list) | `published` in `src/lib/site.js`                                                                     |
| Gallery pieces                                       | `static/art/thumb/` and `static/art/full/` (same file names), count in `src/routes/art/+page.svelte` |
| Photos                                               | drop files in `src/lib/photos/`                                                                      |
| Colours, fonts, spacing                              | `src/app.css`                                                                                        |
| Logo files                                           | `static/brand/`                                                                                      |
| Footer sketch                                        | `src/lib/sketches/branches.js`                                                                       |

The theme follows the DryCreations design system. Light and dark follow the visitor's system setting.

## Where things came from

- The 2019 to 2021 posts were moved over from the old Netlify blog.
- The gallery pieces are from that blog's gallery.
- `static/sketches/voronoi/` is a copy of the `chalkdust-voronoi` repo.
- The layout follows the old `svelte-kit-blog` template.
