/* Funnel counters: loads a tiny page under /e/ in a hidden frame, so Metricool's cookieless
   tracker counts a visit to it. Used for: check-started, check-finished, check-result-sent,
   paper-download, waitlist-joined. Disclosed in privacy.html, section 02. */
window.smTrack = function (name) {
  try {
    var f = document.createElement('iframe');
    f.hidden = true; f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1;
    f.src = '/e/' + name + '.html';
    document.body.appendChild(f);
    setTimeout(function () { f.remove(); }, 10000);
  } catch (e) {}
};
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href$=".pdf"]');
  if (a) window.smTrack('paper-download');
});
