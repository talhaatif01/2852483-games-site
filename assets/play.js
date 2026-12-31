// Browser game page: Reload and Fullscreen for the game frame.
document.addEventListener('DOMContentLoaded', function () {
  var f = document.getElementById('game'); if (!f) return;
  var r = document.getElementById('restart'), fs = document.getElementById('full');
  if (r) r.addEventListener('click', function () { f.src = f.src; });
  if (fs) fs.addEventListener('click', function () {
    var el = f.parentElement;
    if (document.fullscreenElement) { document.exitFullscreen(); return; }
    if (el.requestFullscreen) el.requestFullscreen(); else if (f.requestFullscreen) f.requestFullscreen();
  });
});
