# bocceta-site-code

Page scripts for the Bocceta Studio Webflow site, served through jsDelivr.

One file per page, loaded from the page's footer custom code:

- `home.js`, `services.js`, `ai-strategy.js`, `ai-agents.js`, `custom-ai-solutions.js`,
  `ai-integration.js`, `digital-experiences.js`, `studio.js`, `insights.js`, `article.js`,
  `contact.js`, `legal.js` (Privacy and Terms)

The tablet and mobile menu has no script: it is native in Webflow, inside the Nav component
(`section_site-nav`), opened by the interaction "Nav menu toggle".

URL: `https://cdn.jsdelivr.net/gh/johan416/bocceta-site-code@<version>/<file>.js`
