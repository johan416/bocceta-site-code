/* Bocceta Studio: tablet and mobile menu (≤ 991px), shared by every page.
   Styles are native Webflow classes: site-nav_actions, site-nav_menu-button, site-nav_menu-line (is-top / is-bottom),
   site-nav_menu, site-nav_menu-list, site-nav_menu-item, site-nav_menu-link (is-current), site-nav_menu-text,
   site-nav_menu-number. States are the combo class is-open (and is-lite on the button over white sections).
   The menu is built from each page's own .site-nav_list, so links, ?s= parameters and the current page stay in sync. */
(function () {
  function init() {
    var nav = document.querySelector('[data-bc~="nav"]');
    if (!nav || nav.querySelector('.site-nav_menu')) return;
    var box = nav.querySelector('.site-nav_container');
    var list = nav.querySelector('.site-nav_list');
    if (!box || !list) return;

    // Book a call + menu button grouped on the right
    var cta = box.querySelector('[data-bc~="b"]');

    // Service pages set the component's Link prop to /contact?s=<service>. Carry that to the list's
    // Contact link too, and mark Services as the current section (desktop list and mobile menu).
    var ctaHref = cta && cta.getAttribute('href') || '';
    if (/^\/contact\?s=/.test(ctaHref)) {
      list.querySelectorAll('a').forEach(function (a) {
        var h = a.getAttribute('href') || '';
        if (h === '/contact') a.setAttribute('href', ctaHref);
        if (h === '/services' && !list.querySelector('[aria-current="page"]')) a.setAttribute('aria-current', 'true');
      });
    }
    var actions = document.createElement('div');
    actions.className = 'site-nav_actions';
    if (cta) { cta.parentNode.insertBefore(actions, cta); actions.appendChild(cta); } else { box.appendChild(actions); }

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'site-nav_menu-button';
    btn.setAttribute('aria-controls', 'site-nav-menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Open menu');
    btn.innerHTML = '<span class="site-nav_menu-line is-top"></span><span class="site-nav_menu-line is-bottom"></span>';
    actions.appendChild(btn);

    var panel = document.createElement('nav');
    panel.id = 'site-nav-menu';
    panel.className = 'site-nav_menu';
    panel.setAttribute('aria-label', 'Menu');
    var ul = document.createElement('ul');
    ul.className = 'site-nav_menu-list';
    ul.setAttribute('role', 'list');
    var items = [];
    list.querySelectorAll('a').forEach(function (src, i) {
      var li = document.createElement('li');
      li.className = 'site-nav_menu-item';
      var a = document.createElement('a');
      a.href = src.getAttribute('href');
      var ac = src.getAttribute('aria-current');
      var cur = !!ac || src.classList.contains('cur') || src.classList.contains('w--current');
      a.className = 'site-nav_menu-link' + (cur ? ' is-current' : '');
      if (cur) a.setAttribute('aria-current', ac || 'page');
      var t = document.createElement('span'); t.className = 'site-nav_menu-text'; t.textContent = (src.getAttribute('aria-label') || src.textContent).trim();
      var n = document.createElement('span'); n.className = 'site-nav_menu-number'; n.setAttribute('aria-hidden', 'true');
      n.textContent = (i < 9 ? '0' : '') + (i + 1);
      a.appendChild(t); a.appendChild(n); li.appendChild(a); ul.appendChild(li); items.push(li);
    });
    panel.appendChild(ul);
    nav.appendChild(panel);

    var open = false, wasLite = false, root = document.documentElement;
    var mq = window.matchMedia('(max-width: 991px)');
    var lines = btn.querySelectorAll('.site-nav_menu-line');

    function syncLite() {
      if (open && nav.classList.contains('lite')) nav.classList.remove('lite');
      btn.classList.toggle('is-lite', !open && nav.classList.contains('lite'));
    }
    new MutationObserver(syncLite).observe(nav, { attributes: true, attributeFilter: ['class'] });
    syncLite();

    function set(o, focusBtn) {
      if (o === open) return;
      if (o) wasLite = nav.classList.contains('lite');
      open = o;
      [nav, btn, panel].forEach(function (e) { e.classList.toggle('is-open', o); });
      lines.forEach(function (l) { l.classList.toggle('is-open', o); });
      items.forEach(function (li, i) {
        li.style.transitionDelay = o ? (0.2 + i * 0.05).toFixed(2) + 's' : '0s';
        li.classList.toggle('is-open', o);
      });
      btn.setAttribute('aria-expanded', String(o));
      btn.setAttribute('aria-label', o ? 'Close menu' : 'Open menu');
      root.style.overflow = o ? 'hidden' : '';
      if (o) { nav.classList.remove('lite'); }
      else {
        if (wasLite) nav.classList.add('lite');
        window.dispatchEvent(new Event('scroll')); // let the page script recompute .lite
        if (focusBtn) btn.focus();
      }
      syncLite();
    }

    btn.addEventListener('click', function () { set(!open); });
    panel.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) set(false, true); });
    var onMq = function () { if (!mq.matches) set(false); };
    if (mq.addEventListener) mq.addEventListener('change', onMq); else mq.addListener(onMq);
    window.addEventListener('pageshow', function (e) { if (e.persisted) set(false); }); // back/forward cache only
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
