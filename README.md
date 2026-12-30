# shrinkhlashrivastava.github.io

Portfolio site for Shrinkhla Shrivastava — product designer. Static HTML and CSS,
no build step, served directly by GitHub Pages from the `main` branch.

## Structure

```
index.html                     Home: window scene, projects, experience, notes, about, contact
about/index.html               About, experience, education and certificates
work/<project-slug>/index.html One case study per folder; the folder name is the public URL
assets/
  css/home.css                 Homepage header, contact card, footer and colours, shared by the inner pages
  css/inner.css                The homepage look on the inner pages; loads last
  css/case-<slug>.css          Layout for one page: about, savor, angelpbx
  css/site.css                 Older stylesheet, used only by work/dealer-platform/
  js/inner.js                  Light/dark switch, menus and copy-email button on the inner pages
  js/sunflower.js              Sunflower cursor and its click effect, on every page
  js/lightbox.js               Click-to-enlarge for case study evidence images
  js/site.js                   Older script, used only by work/dealer-platform/
  js/home/                     The homepage's window scene
  images/home/                 Homepage images
  images/brand/                Logo, avatar, portrait
  images/<project-slug>/       Case study imagery, one folder per project
  resume.pdf                   Linked from the header and footer of every page
.nojekyll                      Serve files as-is; skip Jekyll processing
```

## Conventions

- **Paths** are absolute from the site root (`/assets/...`) so a page can move
  between folders without rewriting its references.
- **Names** are lowercase kebab-case and describe content, not export order:
  `homepage-before.webp`, not `3844.png`.
- **Project slugs** match across `work/`, `assets/images/` and the home page card,
  so one project's files stay together. Slugs are public URLs — renaming one breaks
  shared links.
- **Styles** live in `assets/css/`. The homepage keeps its styles in `index.html`.
  Inner pages load `case-<slug>.css`, then `home.css`, then `inner.css`.
- **Light and dark** follow the device until a visitor picks one. The choice is saved
  as `shri-theme` and set as `data-mode` on the root element.
- **Images** carry `width`, `height` and descriptive `alt`; anything below the fold
  also carries `loading="lazy"`.

## Case studies

| Project | URL | Status |
| --- | --- | --- |
| AngelPBX — Smart IVR | `/work/angelpbx/` | Live |
| SAVOR Hospitality | `/work/savor/` | Live |
| Dealer Operations Platform | `/work/dealer-platform/` | Coming soon |

## Local preview

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Use a server rather than opening the files
directly — the root-absolute asset paths do not resolve over `file://`.
