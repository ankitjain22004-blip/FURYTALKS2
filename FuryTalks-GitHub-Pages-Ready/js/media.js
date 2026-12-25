/* Renders js/data/media.js: YouTube video cards (click-to-play) and the photo gallery. */
(function () {
  var M = window.FURYTALKS_MEDIA || {}, vg = document.getElementById('video-gallery'), pg = document.getElementById('photo-gallery');
  function empty(c, t) { c.appendChild(FT.el('p', 'ft-empty', t)); }
  function visualPlaceholder(c, image, alt, heading, message) {
    if (!c) return;
    var card = FT.el('article', 'ft-media-placeholder');
    var img = FT.el('img');
    img.src = image; img.alt = alt; img.loading = 'lazy'; img.decoding = 'async';
    var body = FT.el('div', 'ft-media-placeholder-copy');
    body.appendChild(FT.el('p', 'eyebrow', heading));
    body.appendChild(FT.el('p', 'ft-caption', message));
    card.append(img, body);
    c.appendChild(card);
  }

  var all = (M.videos || []).map(function (v) { return { v: v, id: FT.youtubeId(v.url || v.youtubeId) }; }).filter(function (x) { return x.id; });
  function renderVideos(box, list, msg) {
    if (!box) return;
    if (!list.length) { empty(box, msg); return; }
    box.classList.add('ft-video-grid');
    list.forEach(function (x) {
      var c = FT.el('article', 'ft-video'), vb = FT.el('div', 'ft-video-box'), btn = FT.el('button', 'ft-play');
      btn.type = 'button'; btn.setAttribute('aria-label', 'Play video: ' + (x.v.title || 'FuryTalks video'));
      var im = FT.el('img'), th = FT.safeUrl(x.v.thumbnail || '') || 'https://i.ytimg.com/vi/' + x.id + '/hqdefault.jpg';
      im.src = th; im.alt = ''; im.loading = 'lazy'; im.addEventListener('error', function () { im.remove(); });
      btn.appendChild(im); btn.appendChild(FT.el('span', 'ft-play-icon')); vb.appendChild(btn);
      btn.addEventListener('click', function () {
        var f = FT.el('iframe'); f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(x.id) + '?autoplay=1&rel=0';
        f.title = x.v.title || 'FuryTalks video'; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
        vb.replaceChildren(f);
      });
      c.appendChild(vb);
      if (x.v.category) c.appendChild(FT.el('p', 'eyebrow ft-cat', x.v.category));
      c.appendChild(FT.el('h4', 'serif ft-video-title', x.v.title || ''));
      if (x.v.description) c.appendChild(FT.el('p', 'ft-caption', x.v.description));
      box.appendChild(c);
    });
  }
  var isHi = function (x) { return String(x.v.category || '').toLowerCase() === 'highlight'; };
  var regularVideos = all.filter(function (x) { return !isHi(x); });
  var highlightVideos = all.filter(isHi);
  if (regularVideos.length) renderVideos(vg, regularVideos, 'Videos will be added here soon.');
  else visualPlaceholder(vg, 'images/sections/video-speaker.jpg', 'Illustrative image for Fury Originals video stories', 'Video stories', 'Fury Talks videos and recorded conversations will be featured here.');
  if (highlightVideos.length) renderVideos(document.getElementById('highlight-gallery'), highlightVideos, 'Event highlights will be added here after the event.');
  else visualPlaceholder(document.getElementById('highlight-gallery'), 'images/sections/highlight-crowd.jpg', 'Illustrative image of an event stage and podium', 'Event highlights', 'Photos and highlights from Fury Talks events will be added here.');

  var cl = document.getElementById('coverage-list'), cov = (M.coverage || []).filter(function (c) { return FT.safeUrl(c.url || ''); });
  if (cl) {
    if (!cov.length) visualPlaceholder(cl, 'images/sections/press-mic.jpg', 'Illustrative image of an event audience and seating', 'Media & press', 'Media coverage, articles and features will be added here.');
    else {
      var ulc = FT.el('ul', 'ft-coverage');
      cov.forEach(function (c) {
        var li = FT.el('li'), a = FT.el('a', null, c.title || c.url); a.href = c.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
        if (c.source) a.appendChild(FT.el('small', null, c.source));
        li.appendChild(a); ulc.appendChild(li);
      });
      cl.appendChild(ulc);
    }
  }

  var photos = (M.photos || []).filter(function (p) { return FT.safeUrl(p.src || ''); });
  if (pg) {
    if (!photos.length) empty(pg, 'Photographs will be added here soon.');
    else {
      pg.classList.add('ft-photo-grid');
      var dlg = document.getElementById('photo-dialog'), big = dlg.querySelector('img'), cap = dlg.querySelector('figcaption');
      FT.wireDialog(dlg);
      photos.forEach(function (p) {
        var b = FT.el('button', 'ft-photo'), im = FT.el('img');
        b.type = 'button'; b.setAttribute('aria-label', 'View photo: ' + (p.alt || p.caption || 'FuryTalks event'));
        im.src = p.src; im.alt = p.alt || ''; im.loading = 'lazy'; im.decoding = 'async';
        im.addEventListener('error', function () { b.remove(); });
        b.appendChild(im);
        b.addEventListener('click', function () { big.src = p.src; big.alt = p.alt || ''; cap.textContent = p.caption || ''; FT.openDialog(dlg); });
        pg.appendChild(b);
      });
    }
  }
})();
