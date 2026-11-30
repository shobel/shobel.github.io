// Guide | Lore tabs. Every heading has an id, so the app can deep-link: /serenityrising/#rings, #lore, #champ-f6_huldra …
(function () {
  try {
    var src = STORE.clean(new URLSearchParams(location.search).get('src') || 'guide');
    document.querySelectorAll('a[data-store]').forEach(function (a) { a.href = STORE[a.dataset.store](src); });
  } catch (e) {}
  var root = document.documentElement; root.classList.add('js');
  var tabs = document.querySelectorAll('.tabs a');
  function show(pane) {
    document.querySelectorAll('.pane').forEach(function (p) { p.classList.toggle('on', p.id === pane); });
    tabs.forEach(function (t) { t.classList.toggle('on', t.dataset.pane === pane); t.setAttribute('aria-selected', t.dataset.pane === pane); });
  }
  function go(scroll) {
    var id = decodeURIComponent(location.hash.slice(1));
    var el = id && document.getElementById(id);
    var pane = el ? (el.classList.contains('pane') ? el : el.closest('.pane')) : null;
    show(pane ? pane.id : 'guide');
    if (!scroll) return;
    if (el && !el.classList.contains('pane')) { el.scrollIntoView(); el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); }
    else if (el) window.scrollTo(0, document.querySelector('.tabs').offsetTop);
  }
  window.addEventListener('hashchange', function () { go(true); });
  go(!!location.hash);
})();
