/* About > Learn More: the five topic tabs behave like tabs (one is always open). Clicking the open tab again does nothing.
   Opening/closing itself is handled by main.js via data-toggle / data-group. */
(function () {
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('.ft-learn-tabs [data-toggle]');
    if (!t) return;
    var p = document.getElementById(t.dataset.toggle);
    if (p && p.classList.contains('is-open')) { e.preventDefault(); e.stopPropagation(); }
  }, true);
})();
