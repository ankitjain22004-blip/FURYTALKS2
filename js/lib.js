/* Shared helpers: window.FT */
window.FT = (function () {
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function safeUrl(u) { try { var x = new URL(u, location.href); return /^https?:$/.test(x.protocol) ? u : ''; } catch (e) { return ''; } }
  function youtubeId(v) {
    v = String(v || '').trim();
    if (/^[\w-]{11}$/.test(v)) return v;
    var m = v.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/); return m ? m[1] : '';
  }
  function whatsappUrl(msg) {
    return 'https://wa.me/' + String(window.FURYTALKS_SITE.whatsappNumber).replace(/\D/g, '') + '?text=' + encodeURIComponent(msg);
  }
  function arrow(size) {
    var d = document.createElement('span');
    d.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg>';
    return d.firstChild;
  }
  function openDialog(d) { d.showModal(); }
  function wireDialog(d) {
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    var x = d.querySelector('[data-close]'); if (x) x.addEventListener('click', function () { d.close(); });
  }
  /* ---- shared profile cards (team + speakers): photo, name, designation, View Profile -> dialog with the full details ---- */
  var PH = 'images/speakers/placeholder.svg';
  function social(url, fallback) {
    var u = safeUrl(url || ''); if (!u) return null;
    var m = u.match(/(?:instagram|linkedin)\.com\/(?:in\/|company\/)?([\w.\-]+)/i);
    return { href: u, label: m ? (/instagram/i.test(u) ? '@' : '') + m[1] : fallback };
  }
  function socialLink(s, name, net) {
    var a = el('a', 'ft-social text-link', net + ' '); a.href = s.href; a.target = '_blank'; a.rel = 'noopener noreferrer';
    a.setAttribute('aria-label', name + ' on ' + net); a.appendChild(arrow(13)); return a;
  }
  function normaliseProfile(p) {
    var hasPhoto = !!(p.photo && (safeUrl(p.photo) || !/^[a-z]+:/i.test(p.photo)));
    return { name: p.name, role: p.designation || '', photo: hasPhoto ? p.photo : PH, real: hasPhoto, topic: p.topic || '',
      short: p.shortBio || p.bio || '', full: p.fullBio || p.shortBio || p.bio || '',
      ig: social(p.instagram, 'Instagram'), li: social(p.linkedin, 'LinkedIn') };
  }
  var lastTrigger = null;
  function showProfile(kind, s, trigger, imgAlt) {
    var dlg = document.getElementById('profile-dialog'); if (!dlg) return;
    lastTrigger = trigger;
    var im = dlg.querySelector('img'); im.src = s.photo; im.alt = imgAlt;
    dlg.querySelector('.ft-dlg-kind').textContent = kind;
    dlg.querySelector('h3').textContent = s.name;
    dlg.querySelector('.ft-dlg-role').textContent = s.role;
    var topic = dlg.querySelector('.ft-dlg-topic'); topic.textContent = s.topic ? 'Talk topic: ' + s.topic : ''; topic.hidden = !s.topic;
    var bio = dlg.querySelector('.ft-dlg-bio'); bio.replaceChildren();
    String(s.full || 'Profile details to be added.').split(/\n\s*\n/).forEach(function (t) { if (t.trim()) bio.appendChild(el('p', null, t.trim())); });
    var links = dlg.querySelector('.ft-dlg-links'); links.replaceChildren();
    if (s.ig) links.appendChild(socialLink(s.ig, s.name, 'Instagram'));
    if (s.li) links.appendChild(socialLink(s.li, s.name, 'LinkedIn'));
    links.hidden = !links.childNodes.length;
    openDialog(dlg);
  }
  function profileCard(data, kind) {
    var s = normaliseProfile(data), pre = kind === 'Speaker' ? 'ft-speaker' : 'ft-tcard';
    var li = el('li', pre), fig = el('div', pre + '-photo'), im = el('img', 'ft-pimg');
    im.src = s.photo; im.alt = s.real ? 'Photograph of ' + s.name : 'Placeholder portrait for ' + s.name; im.width = 400; im.height = 500; im.loading = 'lazy'; im.decoding = 'async';
    im.addEventListener('error', function () { if (im.src.indexOf('placeholder') < 0) im.src = PH; });
    fig.appendChild(im); li.appendChild(fig);
    var body = el('div', pre + '-body');
    body.appendChild(el('h3', 'serif ' + pre + '-name', s.name));
    if (s.role) body.appendChild(el('p', pre + '-role', s.role));
    var b = el('button', 'ft-btn ft-viewprofile', 'View Profile'); b.type = 'button'; b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-label', 'View profile of ' + s.name);
    b.addEventListener('click', function () { showProfile(kind, s, b, im.alt); });
    body.appendChild(b); li.appendChild(body); return li;
  }
  function initProfileDialog() {
    var dlg = document.getElementById('profile-dialog'); if (!dlg || dlg.dataset.ready) return; dlg.dataset.ready = '1';
    wireDialog(dlg); dlg.addEventListener('close', function () { if (lastTrigger) lastTrigger.focus(); });
  }
  return { profileCard: profileCard, initProfileDialog: initProfileDialog, el: el, safeUrl: safeUrl, youtubeId: youtubeId, whatsappUrl: whatsappUrl, arrow: arrow, openDialog: openDialog, wireDialog: wireDialog };
})();
