/* FuryTalks — contact details, "Find us" cards and footer links (vanilla JS). Content lives in js/data/*.js. */
(function () {
  'use strict';

  /* ---------- Contact section + footer (values come from js/data/site.js; missing values stay clearly marked) ---------- */
  var SITE = window.FURYTALKS_SITE || {};
  var C = SITE.contact || {};
  var TBA = 'To be announced';
  var UPD = 'Contact details to be updated';
  var wa = SITE.whatsappNumber ? 'https://wa.me/' + String(SITE.whatsappNumber).replace(/\D/g, '') : '';

  function mk(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function extLink(href, text) { var a = mk('a', null, text); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; }
  function safe(u) { try { var x = new URL(u); return /^https?:$/.test(x.protocol) ? u : ''; } catch (e) { return ''; } }

  /* Contact details list */
  var dl = document.getElementById('contact-dl');
  if (dl) {
    function row(label, node) { var r = document.createElement('div'); r.appendChild(mk('dt', null, label)); var dd = mk('dd'); dd.appendChild(node); r.appendChild(dd); dl.appendChild(r); }
    function tba(text) { return mk('span', 'ft-tba', text); }
    row('Organisation', document.createTextNode('Fury Talks'));
    row('Parent Organisation', document.createTextNode('ARC Global'));
    row('Founder', document.createTextNode('Abhishank Jain'));
    row('Email', C.email ? (function () { var a = mk('a', null, C.email); a.href = 'mailto:' + C.email; return a; })() : tba(UPD));
    row('Phone', SITE.phone ? (function () { var a = mk('a', null, SITE.phone); a.href = 'tel:' + String(SITE.phone).replace(/[^\d+]/g, ''); return a; })() : tba(UPD));
    if (wa) row('WhatsApp enquiries', extLink(wa, SITE.whatsappNumber));
    row('Website', safe(SITE.website || '') ? extLink(SITE.website, SITE.website.replace(/^https?:\/\//, '')) : tba(TBA));
    row('Instagram', safe(C.instagram) ? extLink(C.instagram, C.instagramHandle ? '@' + C.instagramHandle : C.instagram) : tba(TBA));
    row('LinkedIn', safe(C.linkedin) ? extLink(C.linkedin, C.linkedin) : tba(TBA));
    row('YouTube', safe(C.youtube) ? extLink(C.youtube, C.youtube) : tba(TBA));
  }

  /* "Get in Touch" uses the existing WhatsApp click-to-chat flow (no new endpoint) */
  var git = document.getElementById('get-in-touch');
  if (git && wa) {
    git.href = wa + '?text=' + encodeURIComponent('Hello Fury Talks, I would like to get in touch.');
    git.target = '_blank'; git.rel = 'noopener noreferrer';
  }

  /* Footer social icons: activate only platforms with a supplied official URL. */
  var socials = document.getElementById('footer-socials');
  if (socials) {
    var socialMarks = { Instagram: '◎', Facebook: 'f', X: '𝕏', LinkedIn: 'in', YouTube: '▶' };
    [['Facebook', C.facebook], ['Instagram', C.instagram], ['X', C.x], ['LinkedIn', C.linkedin], ['YouTube', C.youtube]].forEach(function (s) {
      var li = document.createElement('li'), url = safe(s[1] || ''), item;
      if (url) item = extLink(url, '');
      else item = mk('span', 'is-inactive', '');
      item.classList.add('ft-social-icon');
      item.setAttribute('aria-label', s[0]);
      item.setAttribute('title', s[0]);
      var mark = mk('span', 'ft-social-mark', socialMarks[s[0]]);
      mark.setAttribute('aria-hidden', 'true');
      var label = mk('span', 'ft-social-label', s[0]);
      item.append(mark, label);
      li.appendChild(item);
      socials.appendChild(li);
    });
  }

  /* "Find us" cards */
  var cardsWrap = document.getElementById('contact-cards');
  if (cardsWrap) {
    var iconMarkup = {
      Instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/>',
      Facebook: '<path d="M14 8h3V4h-3a5 5 0 0 0-5 5v3H6v4h3v5h4v-5h3l1-4h-4V9a1 1 0 0 1 1-1z"/>',
      WhatsApp: '<path d="M20.4 11.7a8.4 8.4 0 0 1-12.4 7.4L4 20l1-3.8a8.4 8.4 0 1 1 15.4-4.5z"/><path d="M8.3 8.2c.2-.5.4-.5.7-.5h.5c.2 0 .4 0 .5.4l.8 1.8c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4 0 .6.5.9 1.3 1.6 2.2 2 .2.1.4.1.6-.1l.8-1c.2-.2.4-.2.7-.1l1.7.8c.3.2.4.3.4.5 0 .3-.2 1.2-.8 1.7-.5.5-1.2.7-2 .5-1.2-.3-2.6-1.1-3.8-2.2-1.1-1-2-2.4-2.3-3.4-.3-.9 0-1.7.4-2.4z"/>',
      LinkedIn: '<path d="M5 9v10"/><circle cx="5" cy="5" r="1"/><path d="M10 19v-6a4 4 0 0 1 8 0v6"/><path d="M10 10v9"/>',
      YouTube: '<rect x="3" y="5" width="18" height="14" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none"/>',
      Email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>'
    };
    var entries = [
      { name: 'Instagram', value: C.instagramHandle ? '@' + C.instagramHandle : C.instagram, href: safe(C.instagram || ''), external: true },
      { name: 'Facebook', value: C.facebook || TBA, href: safe(C.facebook || ''), external: true },
      { name: 'WhatsApp', value: SITE.whatsappNumber || TBA, href: wa, external: true },
      { name: 'LinkedIn', value: C.linkedin || TBA, href: safe(C.linkedin || ''), external: true },
      { name: 'YouTube', value: C.youtube || TBA, href: safe(C.youtube || ''), external: true },
      { name: 'Email', value: C.email || UPD, href: C.email ? 'mailto:' + C.email : '', external: false }
    ];
    entries.forEach(function (entry) {
      var card = document.createElement(entry.href ? 'a' : 'div');
      card.className = 'ft-contact-card' + (entry.href ? '' : ' is-unconfigured');
      if (entry.href) {
        card.href = entry.href;
        if (entry.external) { card.target = '_blank'; card.rel = 'noopener noreferrer'; }
      } else { card.setAttribute('aria-disabled', 'true'); }
      var icon = mk('span', 'ft-contact-icon');
      icon.setAttribute('aria-hidden', 'true');
      icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + iconMarkup[entry.name] + '</svg>';
      card.append(icon, mk('span', 'ft-contact-name', entry.name), mk('span', 'ft-contact-value', entry.value));
      cardsWrap.appendChild(card);
    });
  }
})();
