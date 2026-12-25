/* Renders js/data/speakers.js as profile cards inside the 'Meet Our Speakers' panel.
   Cards show photo, name and designation; the complete profile opens from 'View Profile'. */
(function () {
  var grid = document.getElementById('speaker-grid');
  if (!grid) return;
  FT.initProfileDialog();
  var invite = document.getElementById('speaker-invite');
  var items = (window.FURYTALKS_SPEAKERS || []).filter(function (s) { return (s.name || '').trim(); });
  if (!items.length) { grid.hidden = true; return; }
  if (invite) invite.hidden = true;
  items.forEach(function (s) { grid.appendChild(FT.profileCard(s, 'Speaker')); });
})();
