# bocceta-site-code

Page scripts for the Bocceta Studio Webflow site, served through jsDelivr.

One file per page, loaded from the page's footer custom code:

- `home.js`, `services.js`, `ai-strategy.js`, `ai-agents.js`, `custom-ai-solutions.js`,
  `ai-integration.js`, `digital-experiences.js`, `studio.js`, `insights.js`, `article.js`,
  `contact.js`, `legal.js` (Privacy and Terms)

Site-wide (registered in Webflow, every page):

- `nav-menu.js`: tablet and mobile menu (≤ 991px). Builds the dropdown from each page's own
  `.site-nav_list`; the styles are native Webflow classes (`site-nav_menu…`, state combo `is-open`).

URL: `https://cdn.jsdelivr.net/gh/johan416/bocceta-site-code@<version>/<file>.js`
