/* Browser-only form validation and WhatsApp click-to-chat (community and partnership forms; speaker nominations and internship/volunteer applications use the official Google Forms). */
(function () {
  'use strict';

  /* WhatsApp number that receives enquiries. It is read from js/data/site.js (whatsappNumber),
     so you only change it in ONE place. The digits below are only a fallback. */
  var RECIPIENT = String((window.FURYTALKS_SITE || {}).whatsappNumber || '918800219630').replace(/\D/g, '');

  function phoneDigits(v) { return v.replace(/[\s\-().]/g, '').replace(/^(\+91|91|0)(?=\d{10}$)/, ''); }
  function clean(v, multi) {
    v = v.replace(multi ? /[\u0000-\u0009\u000b-\u001f]+/g : /[\u0000-\u001f]+/g, ' ');
    return multi ? v.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim() : v.replace(/\s+/g, ' ').trim();
  }
  function linkedin(v) { return /^(https?:\/\/)/i.test(v) ? v : 'https://' + v; }
  var RULES = {
    name: { empty: 'Please enter your full name.', ok: function (v) { return /^[\p{L}][\p{L}\p{M}\s.'’-]{1,59}$/u.test(v); }, bad: 'Use letters only (2 to 60 characters).' },
    phone: { empty: 'Please enter your phone number.', ok: function (v) { return /^[6-9]\d{9}$/.test(phoneDigits(v)); }, bad: 'Enter a valid 10-digit mobile number (starting 6–9, optionally with +91).' },
    email: { empty: 'Please enter your email address.', ok: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }, bad: 'Enter a valid email address.' },
    linkedin: { ok: function (v) { return /^https?:\/\/([\w-]+\.)*linkedin\.com\/[^\s]+$/i.test(linkedin(v)); }, bad: 'Enter a valid LinkedIn profile link.' },
    consent: { empty: 'Please tick the box to give your consent.' },
    ack: { empty: 'Please tick the box to confirm.' },
    select: { empty: 'Please choose an option.', ok: function () { return true; } },
    optname: { ok: function (v) { return /^[\p{L}][\p{L}\p{M}\s.'’-]{1,59}$/u.test(v); }, bad: 'Use letters only (2 to 60 characters).' },
  };

  function check(input) {
    var rule = RULES[input.dataset.rule], err = document.getElementById(input.id + '-err'), msg = '';
    var multi = input.tagName === 'TEXTAREA', value = clean(input.value, multi);
    if (input.type === 'checkbox') {
      if (!input.checked) msg = rule.empty;
    } else if (!value) {
      if (input.required) msg = (rule && rule.empty) || 'Please fill in this field.';
    } else if (rule && rule.ok) {
      if (!rule.ok(value)) msg = rule.bad;
    } else {
      var min = +input.dataset.min || 2, max = +input.dataset.max || 120;
      if (value.length < min || value.length > max) msg = 'Enter between ' + min + ' and ' + max + ' characters.';
    }
    if (err) err.textContent = msg;
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }

  function field(form, name) {
    var input = form.elements[name];
    if (!input) return '';
    return input.type === 'checkbox' ? (input.checked ? 'Yes' : 'No') : clean(input.value, input.tagName === 'TEXTAREA');
  }

  /* One entry per form: WhatsApp message title + [label, field name, fallback] rows. */
  var SPECS = {
    community: { title: 'NEW FURY TALKS COMMUNITY ENQUIRY', rows: [
      ['Full Name', 'name'], ['Email Address', 'email'], ['Phone Number', 'phone'], ['Organisation / Profession', 'org'],
      ['Interest in the community', 'message', 'Not provided'], ['Understands no guarantee of speaking slot or introduction', 'ack'] ] },
    partner: { title: 'NEW FURY TALKS PARTNERSHIP ENQUIRY', rows: [
      ['Full Name', 'name'], ['Email Address', 'email'], ['Phone Number', 'phone'], ['Organisation', 'org'],
      ['Partnership Interest', 'ptype'], ['Message', 'message', 'Not provided'] ] },
  };

  function enquiryMessage(form, kind) {
    var spec = SPECS[kind] || SPECS.community, lines = [spec.title, ''];
    spec.rows.forEach(function (r) { lines.push(r[0] + ': ' + (field(form, r[1]) || r[2] || '')); });
    return lines.join('\n');
  }

  function setup(id) {
    var form = document.getElementById(id);
    if (!form) return;
    var kind = form.dataset.kind;
    var status = form.querySelector('.ft-status');
    var inputs = Array.prototype.slice.call(form.querySelectorAll('input,textarea,select')).filter(function (input) {
      return input.name !== 'website';
    });
    var trap = form.querySelector('input[name=website]');

    inputs.forEach(function (input) {
      input.addEventListener(input.type === 'checkbox' || input.tagName === 'SELECT' ? 'change' : 'input', function () {
        if (input.getAttribute('aria-invalid') === 'true') check(input);
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (status) {
        status.replaceChildren();
        status.className = 'ft-status';
      }
      var invalid = inputs.filter(function (input) { return !check(input); });
      if (invalid.length) {
        if (status) {
          status.textContent = 'Please correct the highlighted fields and try again.';
          status.classList.add('is-error');
        }
        invalid[0].focus();
        return;
      }
      if (trap && trap.value) return;

      var url = 'https://wa.me/' + RECIPIENT + '?text=' + encodeURIComponent(enquiryMessage(form, kind));
      var opened = window.open(url, '_blank');
      if (opened) opened.opener = null;
      if (!status) return;
       status.className = 'ft-status is-ready';
      status.appendChild(document.createTextNode('WhatsApp is ready. Press Send in WhatsApp to complete your enquiry. If a new tab did not open, '));
      var fallback = document.createElement('a');
      fallback.href = url;
      fallback.target = '_blank';
      fallback.rel = 'noopener noreferrer';
      fallback.textContent = 'open WhatsApp here';
      status.appendChild(fallback);
      status.appendChild(document.createTextNode('.'));
    });
  }

  ['community-form', 'partner-form'].forEach(setup);
})();
