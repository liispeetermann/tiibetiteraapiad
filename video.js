/* YouTube refuses to play embeds on pages opened straight from disk (file://).
   In that case only, swap each embedded player for its thumbnail + play button that opens the video on YouTube.
   On the live site (http/https) the normal embedded player is left untouched. */
(function () {
  if (location.protocol !== 'file:') return;
  document.querySelectorAll('.video-frame iframe[src*="youtube.com/embed/"]').forEach(function (f) {
    var m = f.src.match(/embed\/([\w-]+)/);
    if (!m) return;
    var id = m[1];
    var a = document.createElement('a');
    a.className = 'video-fallback';
    a.href = 'https://www.youtube.com/watch?v=' + id;
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', 'Vaata videot YouTube’is: ' + (f.title || ''));
    a.innerHTML = '<img alt=""><span class="video-play" aria-hidden="true"></span>';
    // Use the full-HD thumbnail (1280x720); fall back step by step if a video has no such size
    var sizes = ['maxresdefault', 'sddefault', 'hqdefault'], i = 0, img = a.querySelector('img');
    var next = function () { if (i < sizes.length) img.src = 'https://i.ytimg.com/vi/' + id + '/' + sizes[i++] + '.jpg'; };
    img.onerror = next;
    img.onload = function () { if (img.naturalWidth <= 120) next(); }; // YouTube's grey placeholder is 120px wide
    next();
    f.replaceWith(a);
  });
})();
