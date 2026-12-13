/* Cookie banner for Google Consent Mode v2.
   The consent defaults are set in each page's <head>, before Google Tag Manager loads:
   everything is "denied" until the visitor accepts, so GA4 only sends cookieless pings.
   Clicking Accept switches analytics on; the choice is remembered in localStorage ("tt-consent").
   Any link with data-cookie-settings reopens the banner so the visitor can change their mind. */
(function () {
  var KEY = 'tt-consent';
  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  var t = en ? {
    text: 'We use cookies to understand how visitors use this site. If you accept, we’ll use analytics cookies (Google Analytics). You can change your choice at any time.',
    accept: 'Accept', reject: 'Reject', label: 'Cookie consent'
  } : {
    text: 'Kasutame küpsiseid, et mõista, kuidas külastajad lehte kasutavad. Nõustudes lubad analüütikaküpsised (Google Analytics). Oma valikut saad igal ajal muuta.',
    accept: 'Nõustun', reject: 'Keeldun', label: 'Küpsiste nõusolek'
  };

  function gtag() { (window.dataLayer = window.dataLayer || []).push(arguments); }
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }

  function choose(value) {
    try { localStorage.setItem(KEY, value); } catch (e) {}
    gtag('consent', 'update', { analytics_storage: value });
    hide();
  }

  var box;
  function show() {
    if (box) { box.hidden = false; return; }
    box = document.createElement('div');
    box.className = 'cookie-banner';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', t.label);
    box.innerHTML = '<p>' + t.text + '</p><div class="cookie-actions">' +
      '<button type="button" class="btn btn-outline" data-v="denied">' + t.reject + '</button>' +
      '<button type="button" class="btn btn-solid" data-v="granted">' + t.accept + '</button></div>';
    box.addEventListener('click', function (e) {
      var v = e.target.getAttribute && e.target.getAttribute('data-v');
      if (v) choose(v);
    });
    document.body.appendChild(box);
  }
  function hide() { if (box) box.hidden = true; }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-cookie-settings]');
    if (a) { e.preventDefault(); show(); }
  });

  if (!stored()) show();
})();
