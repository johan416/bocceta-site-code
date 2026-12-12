# bocceta-site-code

Styles, scripts and assets for the Bocceta Studio Webflow site, served through jsDelivr.

- `code/webflow-reset.css`: neutralises Webflow's element defaults. Load first.
- `code/global.css`, `code/global.js`: shared by every inner page.
- `code/pages/<page>.css|js`: page styles and behaviour. Load after the global files.
- `assets/`: logo.

The rules are the approved kit's, unchanged; only class names follow Finsweet Client-First
(`b brand` → `bs_button is-brand`, `.rv` → `.is-reveal`, …) to match the classes in Webflow.
`code/pages/home.*` is a byte-identical copy of the approved Home (locked).

Reference a pinned tag: `https://cdn.jsdelivr.net/gh/johan416/bocceta-site-code@vX.Y.Z/code/<file>`.
