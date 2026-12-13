/* Cookie banner for Google Consent Mode v2.
   The consent defaults are set in each page's <head>, before Google Tag Manager loads:
   everything is "denied" until the visitor accepts, so GA4 only sends cookieless pings.
   First layer: "Accept all" and "Only necessary" (equally easy, as GDPR requires), plus a
   "Settings" link that opens per-category choices. The choice is remembered in localStorage
   ("tt-consent": "granted" or "denied"). Any link with data-cookie-settings reopens the settings. */
(function () {
  var KEY = 'tt-consent';
  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  var t = en ? {
    label: 'Cookie consent',
    text: 'We use cookies to make the site work and, with your consent, to understand how visitors use it (Google Analytics). You can change your choice at any time.',
    all: 'Accept all', necessary: 'Only necessary', settings: 'Settings', save: 'Save choices',
    nTitle: 'Necessary', nText: 'Needed for the site to work, for example to remember your cookie choice. Always on.',
    aTitle: 'Analytics', aText: 'Help us understand which pages are visited and how the site is used (Google Analytics). The data is anonymous.'
  } : {
    label: 'Küpsiste nõusolek',
    text: 'Kasutame küpsiseid, et leht töötaks, ning sinu nõusolekul ka selleks, et mõista, kuidas külastajad lehte kasutavad (Google Analytics). Oma valikut saad igal ajal muuta.',
    all: 'Nõustun kõigiga', necessary: 'Ainult vajalikud', settings: 'Seaded', save: 'Salvesta valik',
    nTitle: 'Vajalikud', nText: 'Vajalikud lehe toimimiseks, näiteks sinu küpsiste valiku meelde jätmiseks. Alati sees.',
    aTitle: 'Analüütika', aText: 'Aitavad mõista, milliseid lehti külastatakse ja kuidas lehte kasutatakse (Google Analytics). Andmed on anonüümsed.'
  };

  function gtag() { (window.dataLayer = window.dataLayer || []).push(arguments); }
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }

  function choose(value) {
    try { localStorage.setItem(KEY, value); } catch (e) {}
    gtag('consent', 'update', { analytics_storage: value });
    if (box) box.hidden = true;
  }

  var box;
  function build() {
    box = document.createElement('div');
    box.className = 'cookie-banner';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', t.label);
    box.innerHTML =
      '<p>' + t.text + '</p>' +
      '<div class="cookie-prefs" hidden>' +
        '<label class="cookie-opt"><input type="checkbox" checked disabled><span><strong>' + t.nTitle + '</strong>' + t.nText + '</span></label>' +
        '<label class="cookie-opt"><input type="checkbox" data-analytics><span><strong>' + t.aTitle + '</strong>' + t.aText + '</span></label>' +
      '</div>' +
      '<div class="cookie-actions">' +
        '<button type="button" class="btn btn-outline" data-act="necessary">' + t.necessary + '</button>' +
        '<button type="button" class="btn btn-solid" data-act="all">' + t.all + '</button>' +
      '</div>' +
      '<div class="cookie-actions cookie-save" hidden>' +
        '<button type="button" class="btn btn-outline" data-act="save">' + t.save + '</button>' +
        '<button type="button" class="btn btn-solid" data-act="all">' + t.all + '</button>' +
      '</div>' +
      '<button type="button" class="cookie-link" data-act="settings">' + t.settings + '</button>';
    box.addEventListener('click', function (e) {
      var act = e.target.getAttribute && e.target.getAttribute('data-act');
      if (act === 'all') choose('granted');
      else if (act === 'necessary') choose('denied');
      else if (act === 'save') choose(box.querySelector('[data-analytics]').checked ? 'granted' : 'denied');
      else if (act === 'settings') openSettings();
    });
    document.body.appendChild(box);
  }

  function show(settings) {
    if (!box) build();
    var p = box.querySelector('.cookie-prefs');
    p.hidden = !settings;
    box.querySelector('.cookie-actions:not(.cookie-save)').hidden = !!settings;
    box.querySelector('.cookie-save').hidden = !settings;
    box.querySelector('.cookie-link').hidden = !!settings;
    box.querySelector('[data-analytics]').checked = stored() === 'granted';
    box.hidden = false;
  }
  function openSettings() { show(true); }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-cookie-settings]');
    if (a) { e.preventDefault(); openSettings(); }
  });

  if (!stored()) show(false);
})();
