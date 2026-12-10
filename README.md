# Nurvimó experts website

A static site: no build step, no server code. Open `index.html` in a browser, or host it as is.

## Host it on GitHub Pages
1. Create a new repository on GitHub (for example `nurvimo-site`).
2. Upload everything in this folder to the root of the repository, keeping the `img` folder as it is.
3. In the repository go to **Settings › Pages**, set **Source** to "Deploy from a branch", choose `main` and `/ (root)`, then save.
4. After a minute the site is live at `https://<your-username>.github.io/nurvimo-site/`.

To use nurvimo.com instead, add the domain under **Settings › Pages › Custom domain** and point your DNS to GitHub Pages.

## What's where
- `index.html`: the whole site (pages, styles and logic)
- `data.js`: the 21 experts and the 8 categories
- `scripts.js`: each expert's trailer script
- `trailer.js`, `trailer.css`: the animated trailer player
- `img/`: expert photos, logo, billboards, skill photos (`img/skills`) and toolkit covers (`img/kit`)

## Editing
- Change an expert's details in `data.js`.
- Change a trailer's lines in `scripts.js`.
- Add a photo for Taiwo: save it as `img/taiwo.jpg` and set `img:"taiwo"` on Taiwo in `data.js`.
