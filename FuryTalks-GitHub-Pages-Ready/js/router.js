/* Page behaviour: sticky navigation (mobile menu + active-section highlight), expandable panels, in-page links.
   - Buttons with data-toggle="panel-id" open/close the matching .ft-x panel with a smooth animation.
     Buttons that share data-group (the About topics) behave like tabs: opening one closes the others.
   - Any #hash link (also from inside panels, the footer or JS-built buttons) opens the panels that contain its target and scrolls there,
     e.g. #join-community opens the community form, #fury-originals opens that initiative card.
   - Sections are listed in the nav (a[data-nav]); the one in view gets aria-current="true".
   - CONTENT VIEWS (laptop AND phone): the lower content buttons (Learn More, Meet Our Team, Share Your Journey, How Our Speaker
     Selection Process Works, Read More ...) open their content as a separate view: only that content, then Contact, then the footer.
     See the "content views" block below. The top header navigation is not part of this.
   - PHONES ONLY: the site behaves like a multi-page website (one page at a time, real browser Back button). See the
     "mobile page navigation" block below. Desktop / laptop keeps the original continuous scrolling page. */
(function () {
  'use strict';
  var reduce = function () { return matchMedia('(prefers-reduced-motion: reduce)').matches; };
  var behavior = function () { return reduce() ? 'auto' : 'smooth'; };
  var header = document.getElementById('site-header');
  var toggleBtn = header && header.querySelector('.ft-nav-toggle');
  var list = header && header.querySelector('.ft-nav-list');

  /* ---------- mobile menu ---------- */
  function setMenu(open) {
    if (!header || !toggleBtn) return;
    header.classList.toggle('is-open', open);
    toggleBtn.setAttribute('aria-expanded', String(open));
    toggleBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    toggleBtn.querySelector('.ft-nav-toggle-label').textContent = open ? 'Close' : 'Menu';
    document.documentElement.style.overflow = open ? 'hidden' : '';
  }
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () { setMenu(!header.classList.contains('is-open')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && header.classList.contains('is-open')) { setMenu(false); toggleBtn.focus(); } });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1200) setMenu(false); });
  }

  /* ---------- expandable panels ---------- */
  function panelButtons(id) { return document.querySelectorAll('[data-toggle="' + id + '"]'); }
  function setPanel(panel, open) {
    if (!panel) return false;
    var was = panel.classList.contains('is-open');
    panel.classList.toggle('is-open', open);
    if (open) panel.removeAttribute('inert'); else panel.setAttribute('inert', '');
    panelButtons(panel.id).forEach(function (b) {
      b.setAttribute('aria-expanded', String(open));
      var l = b.querySelector('.ft-btn-label');
      if (l) { if (!l.dataset.closed) l.dataset.closed = l.textContent; l.textContent = open ? (l.dataset.open || 'Show less') : l.dataset.closed; }
    });
    return open && !was;                                  // true when it has just been opened
  }
  function closeGroup(group, except) {
    document.querySelectorAll('.ft-x[data-group="' + group + '"].is-open').forEach(function (p) { if (p !== except) setPanel(p, false); });
  }
  function openPanel(panel) {
    if (panel.dataset.group) closeGroup(panel.dataset.group, panel);
    return setPanel(panel, true);
  }

  /* Give every expandable section a clear way back to the button that opened it. */
  document.querySelectorAll('.ft-x[id]').forEach(function (panel) {
    var inner = panel.querySelector('.ft-x-inner');
    if (!inner || inner.querySelector('[data-ft-panel-back]')) return;
    var back = document.createElement('button');
    back.type = 'button';
    back.className = 'ft-btn ft-btn-ghost ft-panel-back';
    back.textContent = '← Back';
    back.setAttribute('data-ft-panel-back', panel.id);
    back.setAttribute('aria-label', 'Close this section and return to its button');
    back.addEventListener('click', function () {
      if (viewId === panel.id) { leaveView(); return; }       // a content view: behave exactly like the browser Back button
      var trigger = panel._ftTrigger || panelButtons(panel.id)[0];
      setPanel(panel, false);
      if (trigger) {
        setTimeout(function () {
          trigger.scrollIntoView({ behavior: behavior(), block: 'center' });
          try { trigger.focus({ preventScroll: true }); } catch (e) { trigger.focus(); }
        }, 30);
      }
    });
    inner.insertBefore(back, inner.firstChild);
  });

  /* ---------- content views (laptop and phone) ----------
     A content button (anything with data-toggle that opens a top-level .ft-x panel: Learn More, Meet Our Team, Share Your Journey,
     How Our Speaker Selection Process Works, Read More ...) no longer expands inline. It opens that panel as its own view:
       selected content  ->  footer      (every other section is hidden while the view is open)
     The real panel is shown where it already lives in the page; the rest of its section is hidden with a class. Nothing is copied,
     moved or rewritten, so text, images and styling are the originals. Closing the view removes the classes again.
     History: opening a view is a pushState (URL hash = the button's panel id, e.g. #speaker-journey), so the phone / browser Back
     button returns to the exact previous view and scroll position, Forward works, and a refresh or a shared link opens the same view.
     Nothing is hidden unless a content button (or a link to its content) has been used. */
  var viewId = null;                                       // id of the panel currently shown as a view, or null
  var viewNav = false;                                     // true while a popstate we handled is still firing its hashchange
  var instantTimer;
  function byId(id) { return id ? document.getElementById(id) : null; }
  function isViewPanel(panel) {                            // a top-level expandable panel that is not one of the Learn More topic tabs
    return !!panel && panel.classList.contains('ft-x') && !panel.dataset.group &&
      !(panel.parentElement && panel.parentElement.closest('.ft-x'));
  }
  /* which view does this id belong to? (the panel itself, something inside it, or a card whose Read More panel it opens) */
  function viewIdFor(id) {
    var el = byId(id);
    if (!el) return null;
    if (el.dataset.autoopen) { var ap = byId(el.dataset.autoopen); if (isViewPanel(ap)) return ap.id; }
    var p = el.classList.contains('ft-x') ? el : el.closest('.ft-x'), top = null;
    while (p) { top = p; p = p.parentElement && p.parentElement.closest('.ft-x'); }
    return isViewPanel(top) ? top.id : null;
  }
  function isViewOpen() { return document.body.classList.contains('ft-view-open'); }
  function noAnim() {                                      // a view is a page: open / close without the accordion animation
    document.body.classList.add('ft-view-instant');
    clearTimeout(instantTimer);
    instantTimer = setTimeout(function () { document.body.classList.remove('ft-view-instant'); }, 120);
  }
  function clearViewMarks() {
    document.querySelectorAll('.ft-view-hide,.ft-view-path,.ft-view-unit').forEach(function (n) {
      n.classList.remove('ft-view-hide', 'ft-view-path', 'ft-view-unit');
    });
    document.querySelectorAll('.ft-view-owner').forEach(function (n) { n.classList.remove('ft-view-owner'); });
  }
  function clearView() {
    if (!viewId && !isViewOpen()) return;
    var panel = byId(viewId);
    noAnim();
    clearViewMarks();
    if (panel) setPanel(panel, false);
    viewId = null;
    document.body.classList.remove('ft-view-open');
    document.body.removeAttribute('data-ft-view');
    update();
  }
  function applyView(panelId) {
    var panel = byId(panelId), owner = rootSectionFor(panel);
    if (!panel || !owner) return false;
    if (viewId && viewId !== panelId) clearView();
    clearViewMarks();
    var unit = panel.closest('.ft-icard') || panel;        // a card keeps its picture, title and intro above its Read More text
    unit.classList.add('ft-view-unit');
    for (var node = unit; node && node !== owner; node = node.parentElement) {
      node.parentElement.classList.add('ft-view-path');
      [].forEach.call(node.parentElement.children, function (sib) { if (sib !== node) sib.classList.add('ft-view-hide'); });
    }
    if (unit !== panel) panelButtons(panelId).forEach(function (b) { if (unit.contains(b)) b.classList.add('ft-view-hide'); });   // its own Read More / Show less button
    owner.classList.add('ft-view-owner');
    noAnim();
    openPanel(panel);
    viewId = panelId;
    document.body.classList.add('ft-view-open');
    document.body.setAttribute('data-ft-view', panelId);
    if (header && header.classList.contains('is-open')) setMenu(false);
    update();
    return true;
  }
  function keepScroll() {                                  // store the scroll position inside the current History entry
    try { history.replaceState(Object.assign({}, history.state, { ft: 1, y: Math.round(window.scrollY) }), '', location.href); } catch (e) {}
  }
  function restoreScroll(y) {
    jumpTo(y);
    requestAnimationFrame(function () { jumpTo(y); });
  }
  /* a content button / link was activated: new History entry + the separate view */
  function openView(panelId, targetId) {
    if (viewId === panelId) { jumpTo(0); return; }         // already showing it
    keepScroll();                                          // so Back returns to the exact place the button was clicked
    try { history.pushState({ ft: 1, y: 0, v: panelId, b: 1 }, '', '#' + (targetId || panelId)); } catch (e) {}
    showView(panelId, targetId, 0);
  }
  /* show a view and place the visitor: top of the view, or the restored position */
  function showView(panelId, targetId, y) {
    navToken++;
    if (isMobile()) { var owner = rootSectionFor(byId(panelId)); showPage(pageOf(owner) || 'home'); }
    applyView(panelId);
    if (y > 0) { restoreScroll(y); return; }
    jumpTo(0);
    var t = targetId && targetId !== panelId && byId(targetId);
    if (t && !t.classList.contains('ft-x')) setTimeout(function () { t.scrollIntoView({ behavior: behavior(), block: 'start' }); }, 30);
  }
  /* the "← Back" inside a view: same as the browser Back button; for a directly opened link there is nothing to go back to */
  function leaveView() {
    if (history.state && history.state.b) { history.back(); return; }
    var owner = rootSectionFor(byId(viewId)), ownerId = owner && owner.id || 'home';
    try { history.replaceState({ ft: 1, y: 0 }, '', '#' + ownerId); } catch (e) {}
    if (isMobile()) render(ownerId, 0); else { clearView(); jumpTo(0); go(ownerId); }
  }

  /* ---------- mobile page navigation (phones only) ----------
     Desktop / laptop: untouched, one continuous page.
     Phones: the site behaves like a normal multi-page website.
       - Home, About Us, Our Initiatives, Events, Speakers ... each open on their own, followed by Contact and the footer.
       - Every page change is a real History entry (pushState), so the phone/browser Back button returns to the previous
         page and its scroll position; Forward works too.
       - The URL hash is the single source of truth (#about, #events, #fury-talks-live ...). A direct link, a refresh or a
         shared URL therefore opens the right page; no hidden state is needed. No hash = Home.
     What counts as "a page" is a direct child <section> of #app; the stats strip and the closing call-to-action band carry
     data-mobile-page="home" so they belong to Home. Contact and the footer are shown under every page (CSS).
     The phone media query is the one defined in index.html (window.FT_MOBILE_QUERY) and mirrored in css/final.css. */
  var mobileMq = window.matchMedia(window.FT_MOBILE_QUERY || '(max-width: 767px)');
  /* The phone page-per-section mode is switched off: phones now scroll the whole website exactly like a laptop, and only the
     content buttons open a separate view. (Set to mobileMq.matches to bring the old mode back.) */
  function isMobile() { return false; }
  var app = document.getElementById('app');
  var links = [].slice.call(document.querySelectorAll('a[data-nav]'));
  var BASE_TITLE = document.title;
  var navTitles = {};
  links.forEach(function (a) { navTitles[a.getAttribute('href').slice(1)] = a.textContent.replace(/\s+/g, ' ').trim(); });
  var navToken = 0;                                        // lets a newer navigation cancel an older, still-pending scroll

  function rootSectionFor(el) {
    var node = el;
    if (!el || !app) return null;
    while (node && node.parentElement && node.parentElement !== app) node = node.parentElement;
    return node && node.parentElement === app && node.tagName === 'SECTION' ? node : null;
  }
  function pageOf(section) { return section ? (section.getAttribute('data-mobile-page') || section.id || null) : null; }
  /* which page does this id live on? 'home' for no id; null when the id does not exist on the page */
  function pageForId(id) {
    if (!id) return 'home';
    var el = document.getElementById(id);
    return el ? pageOf(rootSectionFor(el)) : null;
  }
  function currentPage() { return document.body.getAttribute('data-ft-page'); }
  function setCurrentNav(page) {
    links.forEach(function (a) {
      if (a.getAttribute('href') === '#' + page) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  /* instant jump: the page has html{scroll-behavior:smooth}, which would otherwise animate even scrollTo({behavior:'auto'}) */
  function jumpTo(y) {
    var root = document.documentElement, prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, Math.max(0, y || 0));
    root.style.scrollBehavior = prev;
  }
  function rememberScroll() {                              // keep the scroll position inside the current History entry
    keepScroll();
  }
  function showPage(page) {
    var first = null;
    app.querySelectorAll(':scope > section').forEach(function (s) {
      var on = pageOf(s) === page;
      s.classList.toggle('ft-mobile-current', on);
      s.classList.remove('ft-mobile-first');
      if (on && !first) first = s;
    });
    if (first && page !== 'home') first.classList.add('ft-mobile-first');   // clears the fixed header (Home starts with the hero)
    document.body.classList.add('ft-mobile-page');
    document.body.setAttribute('data-ft-page', page);
    document.documentElement.classList.add('ft-mp-ready');
    document.title = page !== 'home' && navTitles[page] ? navTitles[page] + ' — Fury Talks' : BASE_TITLE;
    setCurrentNav(page);
  }
  function clearPage() {
    document.body.classList.remove('ft-mobile-page');
    document.body.removeAttribute('data-ft-page');
    app.querySelectorAll(':scope > section.ft-mobile-current,:scope > section.ft-mobile-first').forEach(function (s) {
      s.classList.remove('ft-mobile-current', 'ft-mobile-first');
    });
    document.title = BASE_TITLE;
    update();
  }
  /* show the page that owns `id`, then put the visitor at `y` (restored position) or at the target inside the page */
  function render(id, y) {
    var vid = viewIdFor(id);
    if (vid) { showView(vid, id, y); return; }             // a content view (owner section is made the current phone page)
    clearView();
    var page = pageForId(id) || 'home';
    navToken++;
    showPage(page);
    if (header && header.classList.contains('is-open')) setMenu(false);
    if (y > 0) { jumpTo(y); return; }
    jumpTo(0);
    if (id && id !== page) go(id);                         // a target inside the page: open its panel and scroll to it
  }
  /* a link was activated on a phone: add a History entry and show the page */
  function navigate(id) {
    var here = location.hash.slice(1);
    if ((here || 'home') === (id || 'home') && pageForId(id) === currentPage()) {   // already there: just go to the top of it
      if (header && header.classList.contains('is-open')) setMenu(false);
      if (id === pageForId(id) || id === 'home') jumpTo(0); else go(id);
      return;
    }
    rememberScroll();                                      // so Back returns to where the visitor was on the page they leave
    var url = id === 'home' ? location.pathname + location.search : '#' + id;     // Home is the plain URL
    history.pushState({ ft: 1, y: 0 }, '', url);
    render(id, 0);
  }

  /* browser / phone Back and Forward */
  window.addEventListener('popstate', function (e) {
    var y = e.state && typeof e.state.y === 'number' ? e.state.y : 0;
    if (isMobile()) { render(location.hash.slice(1), y); return; }
    var id = location.hash.slice(1), vid = viewIdFor(id);
    if (!vid && !isViewOpen()) return;                     // laptop, no view involved: plain history, untouched
    viewNav = true; setTimeout(function () { viewNav = false; }, 150);   // the hashchange that follows must not scroll to a section
    if (vid) { showView(vid, id, y); return; }
    clearView();                                           // Back / Forward out of a view: the full website, at the saved position
    if (e.state && typeof e.state.y === 'number') restoreScroll(y); else if (id) go(id);
  });
  var scrollSaveTimer;
  window.addEventListener('scroll', function () {          // so a refresh (or returning to this entry) keeps the reading position
    if (!isMobile() && !isViewOpen()) return;
    clearTimeout(scrollSaveTimer);
    scrollSaveTimer = setTimeout(rememberScroll, 200);
  }, { passive: true });

  /* first paint, refresh and direct links on a phone */
  function startMobile() {
    try { history.scrollRestoration = 'manual'; } catch (e) {}          // we restore the position ourselves, after the right page is showing
    var id = location.hash.slice(1), page = pageForId(id) || 'home';
    var saved = history.state && typeof history.state.y === 'number' ? history.state.y : 0;
    render(id, !id || id === page || viewIdFor(id) ? saved : 0);            // refresh keeps the position; a deep link goes to its target
  }
  function stopMobile() {
    try { history.scrollRestoration = 'auto'; } catch (e) {}
    clearPage();
    var hv = viewIdFor(location.hash.slice(1));
    if (hv) { showView(hv, location.hash.slice(1), 0); return; }          // a content view stays open when the window grows
    if (location.hash.length > 1) go(location.hash.slice(1));
  }
  function onModeChange() { if (isMobile()) startMobile(); else stopMobile(); }
  if (mobileMq.addEventListener) mobileMq.addEventListener('change', onModeChange); else if (mobileMq.addListener) mobileMq.addListener(onModeChange);

  /* open everything that contains the target, then scroll to it. Returns false if the id is not on this page. */
  function go(id) {
    if (id === 'home') { window.scrollTo({ top: 0, behavior: behavior() }); return true; }
    var el = id && document.getElementById(id);
    if (!el) return false;
    var token = navToken;
    var opened = false, p = el.classList.contains('ft-x') ? el : el.closest('.ft-x');
    while (p) { opened = openPanel(p) || opened; p = p.parentElement && p.parentElement.closest('.ft-x'); }
    var d = el.closest('details'); while (d) { d.open = true; d = d.parentElement && d.parentElement.closest('details'); }
    if (el.dataset.autoopen) { var ap = document.getElementById(el.dataset.autoopen); if (ap) opened = openPanel(ap) || opened; }
    setTimeout(function () {
      if (token !== navToken) return;                      // the visitor has already moved on to another page
      el.scrollIntoView({ behavior: behavior(), block: 'start' });
      var form = el.querySelector && el.querySelector('form');
      var f = form && form.querySelector('input:not([type=hidden]):not([tabindex="-1"]),select,textarea');
      if (f) { try { f.focus({ preventScroll: true }); } catch (e) { f.focus(); } }
    }, opened ? 470 : 0);
    return true;
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || !e.target.closest) return;
    var t = e.target.closest('[data-toggle]');
    if (t) {
      var panel = document.getElementById(t.dataset.toggle);
      if (panel) {
        e.preventDefault();
        if (isViewPanel(panel)) { openView(panel.id); return; }           // content button: separate view with its own History entry
        var open = !panel.classList.contains('is-open');
        if (open) {
          panel._ftTrigger = t;
          openPanel(panel);
          setTimeout(function () { panel.scrollIntoView({ behavior: behavior(), block: 'start' }); }, 470);
        } else {
          setPanel(panel, false);
        }
      }
      return;
    }
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    var a = e.target.closest('a[href^="#"]');
    if (!a || a.target === '_blank') return;
    var id = a.getAttribute('href').slice(1);
    if (!id) return;
    var linkView = viewIdFor(id);
    if (linkView) { e.preventDefault(); openView(linkView, id); return; }   // a link to a content button's content (e.g. #join-community)
    if (isViewOpen() && id !== 'contact' && byId(id) && byId(id).closest('#contact')) {   // Get in Touch etc.: stay in the view, scroll to Contact
      e.preventDefault(); byId(id).scrollIntoView({ behavior: behavior(), block: 'start' }); return;
    }
    if (isMobile()) {                                      // phones: every in-site link is a page change with its own History entry
      if (pageForId(id) === null) return;                  // unknown target: leave it to the browser
      e.preventDefault();
      navigate(id);
      return;
    }
    if (isViewOpen() && (id === 'home' || byId(id))) {     // leaving a content view through a normal link: back to the full page first
      keepScroll(); clearView(); jumpTo(0);
    }
    if (go(id)) {                                          // desktop / laptop: unchanged continuous page
      e.preventDefault();
      history.pushState(null, '', '#' + id);
      if (header && header.classList.contains('is-open')) setMenu(false);
    }
  });
  window.addEventListener('hashchange', function () {
    if (isMobile() || viewNav) return;                     // phones (and content views) are handled by popstate
    var hash = location.hash.slice(1);
    if (hash) go(hash);
  });
  window.addEventListener('load', function () {
    if (isMobile()) return;                                // phones were positioned by startMobile()
    if (viewIdFor(location.hash.slice(1))) { restoreScroll(history.state && history.state.y || 0); return; }
    if (location.hash.length > 1) setTimeout(function () { go(location.hash.slice(1)); }, 60);
  });

  /* ---------- sticky header state + active section ---------- */
  var targets = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  var ticking = false;
  function update() {
    ticking = false;
    if (document.body.classList.contains('ft-mobile-page')) { setCurrentNav(currentPage()); return; }
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (isViewOpen()) {                                    // hidden sections have no position: highlight the section the view belongs to
      var ow = rootSectionFor(byId(viewId));
      if (ow) links.forEach(function (a) { if (a.getAttribute('href') === '#' + ow.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      return;
    }
    var cur = 0, probe = 140;
    targets.forEach(function (s, i) { if (s && s.getBoundingClientRect().top <= probe) cur = i; });
    if (window.innerHeight + y >= document.documentElement.scrollHeight - 4) cur = targets.length - 1;
    links.forEach(function (a, i) { if (i === cur) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', update);
  if (isMobile()) startMobile();
  else {
    var initView = viewIdFor(location.hash.slice(1));      // laptop: a refresh / shared link to a content view opens that view
    if (initView) { showView(initView, location.hash.slice(1), history.state && history.state.y || 0); }
  }
  update();

  /* ---------- gentle reveal of cards while scrolling (skipped for reduced motion; content stays visible without JS) ---------- */
  if ('IntersectionObserver' in window && !reduce()) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    document.querySelectorAll('.ft-box,.ft-stat,.ft-pic,.ft-nominate-cta,.ft-wide-box,.ft-policy-box,.ft-media-block').forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) return;       // already on screen: leave as is
      el.classList.add('ft-reveal'); io.observe(el);
    });
  }
})();
