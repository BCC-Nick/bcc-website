/* Scrolling client quotes (testimonials column + home strip).
   - Quotes are real text in the HTML; this script only adds motion.
   - Motion pauses on hover, on keyboard focus, and with the Pause button (WCAG 2.2.2).
   - With prefers-reduced-motion, nothing moves and the list simply scrolls by hand. */
(function () {
  var params = new URLSearchParams(location.search);
  var layout = params.get('layout'), strip = params.get('strip');
  if (layout) document.body.classList.add('layout-' + layout);
  if (strip === 'still') document.body.classList.add('strip-still');
  if (layout === 'still') document.body.classList.add('strip-still');

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var still = reduce || document.body.classList.contains('layout-still') || document.body.classList.contains('layout-wall');

  document.querySelectorAll('.motion-toggle').forEach(function (btn) {
    var track = document.getElementById(btn.getAttribute('data-target'));
    if (!track) return;
    var isStrip = track.classList.contains('marquee-track');
    var noMotion = reduce || (isStrip ? document.body.classList.contains('strip-still') : still);
    if (noMotion) { btn.hidden = true; track.classList.add('no-motion'); return; }
    // Duplicate the items once so the loop is seamless; the copies are hidden from screen readers.
    Array.prototype.slice.call(track.children).forEach(function (li) {
      var c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.appendChild(c);
    });
    // Speed: about 40px per second regardless of how many quotes there are.
    var size = isStrip ? track.scrollWidth / 2 : track.scrollHeight / 2;
    track.style.setProperty('--dur', Math.max(30, Math.round(size / 40)) + 's');
    track.classList.add('moving');
    btn.addEventListener('click', function () {
      var paused = track.classList.toggle('paused');
      btn.setAttribute('aria-pressed', paused ? 'true' : 'false');
      btn.textContent = paused ? 'Play' : 'Pause';
    });
  });
})();
