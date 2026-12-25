/* Renders js/data/team.js (exactly the entries listed there) as profile cards in About > Our Team.
   Cards show photo, name and designation; the full profile opens from 'View Profile'. */
(function () {
  var grid = document.getElementById('team-grid');
  if (!grid) return;
  FT.initProfileDialog();
  (window.FURYTALKS_TEAM || []).forEach(function (m) {
    if (!(m.name || '').trim()) return;
    grid.appendChild(FT.profileCard(m, 'Team Member'));
  });
})();
