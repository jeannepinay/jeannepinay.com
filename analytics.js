/* Google Analytics (GA4), loaded on every page view. No consent banner (owner's choice). */
(function () {
  var GA_ID = 'G-DVQKSZ3JN3';            // Google Analytics measurement ID
  var KEY = 'jp-notrack';                // set in the owner's own browsers so their visits are not counted

  // Owner opt-out: visit any page with ?notrack=1 once per browser (?notrack=0 turns tracking back on).
  var notice = null;
  try {
    var m = location.search.match(/[?&]notrack=([01])/);
    if (m) {
      if (m[1] === '1') { localStorage.setItem(KEY, '1'); notice = 'Your visits from this browser are no longer counted in Google Analytics.'; }
      else { localStorage.removeItem(KEY); notice = 'Google Analytics is counting visits from this browser again.'; }
      var clean = location.search.replace(/([?&])notrack=[01]&?/, '$1').replace(/[?&]$/, '');
      history.replaceState(null, '', location.pathname + clean + location.hash);
    }
  } catch (e) {}
  if (notice) {
    document.addEventListener('DOMContentLoaded', function () {
      var d = document.createElement('div');
      d.textContent = notice;
      d.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;' +
        'background:#222;color:#fff;padding:10px 16px;border-radius:6px;font:14px/1.4 sans-serif;max-width:90%;text-align:center';
      document.body.appendChild(d);
      setTimeout(function () { d.remove(); }, 6000);
    });
  }

  var off = false;
  try { off = localStorage.getItem(KEY) === '1'; } catch (e) {}
  if (off || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) return;   // owner's browser or local preview

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GA_ID, { anonymize_ip: true });
  try { localStorage.removeItem('analytics-consent'); } catch (e) {}   // leftover from the old banner
})();
