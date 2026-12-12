# bocceta-web

Front-end scripts for the Bocceta Studio Webflow site, served through jsDelivr.

- `js/global.js`: shared behaviour (rolling-letter buttons, reveal on scroll, pixel transition).
- `js/<page>.js`: page behaviour. Load after `global.js`.

Class names follow Finsweet Client-First, matching the classes in Webflow.
Release with a tag (`vX.Y.Z`) and reference it as
`https://cdn.jsdelivr.net/gh/johan416/bocceta-web@vX.Y.Z/js/<file>.js`.
