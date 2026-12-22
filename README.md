# Portfolio site

A static site: plain HTML, CSS and a few lines of JavaScript. It needs Node 18 or newer to build and nothing to install.

    node build.mjs        writes the finished site to dist/

## Changing things

| To change | Edit |
|---|---|
| Headline, services, principles, experience, ways of working, links | `content/site.mjs` |
| A project, or add a new one | `content/projects.mjs` (add an object; the card and its page are generated) |
| Colours, type, spacing | `src/styles.css` (colours are the variables on the first line) |
| Photo and screenshots | `assets/img/` (WebP; use the file name without its extension in the content) |
| Page structure | `build.mjs` |

## Publishing

The site is live at <https://tanmayjain70.github.io>. Every push to `main` rebuilds and publishes it through GitHub Actions (`.github/workflows/publish.yml`), which takes about a minute.

To move it to its own domain, change `url` in `content/site.mjs`, then set the domain under Settings, Pages in the repository.
