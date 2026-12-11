# Saksham Singh Kushwaha — academic website

Static HTML, CSS, and JavaScript. No package installation, Ruby, Jekyll, or frontend build is required.

## Preview

Use Python 3.9 or newer:

```sh
python3 tools/serve.py
```

Open http://127.0.0.1:8765. Choose another port with `--port 8766` if needed.

## Editing

- `docs/index.html`: biography, news, research interests, experience, activities, and footer.
- `docs/styles.css` and `docs/fonts.css`: responsive layout and locally hosted fonts.
- `docs/app.js`: photo switching, research illustrations, employer tabs, and publication filters.
- `data/publications.json`: publication records, contribution categories, links, and preview media.

After editing publication data, regenerate the static markup:

```sh
python3 tools/render_publications.py
```

The JSON is the editable source; the generated HTML keeps all publications available without JavaScript. Lead shows first/co-first-authored papers. Collaborative contains GRAVITY, OmniSonic, and AVRobustBench. Animated GIF previews use still alternatives when reduced motion is requested. Update the CSS/JavaScript query version in `docs/index.html` after changing those assets.

## GitHub Pages

This branch does not contain a deployment workflow. To publish it later, select **Settings → Pages → Deploy from a branch → redesign → /docs**. The `.nojekyll` file serves the prepared static files directly. This keeps the homepage at https://sakshamsingh1.github.io/.

The existing `main` branch retains the earlier website. Pushing this branch does not change the Pages publishing source.

## Assets and existing links

Only referenced website assets, required attribution/license files, and existing public research downloads are included. The CV, slides, and posters remain under `docs/assets/files/` so published `/assets/files/...` URLs continue to work. Active original paper images reuse their established `/assets/img/...` paths. Download links use these public file paths instead of depending on the `main` branch's GitHub file viewer.

Draft snapshots, duplicate thumbnails, unused video previews, raw source-photo copies, old research SVGs, and the previous Jekyll theme are excluded. See [CREDITS.md](CREDITS.md) for asset sources and notices.
