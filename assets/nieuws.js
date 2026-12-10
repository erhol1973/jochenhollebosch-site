/* Toont de wekelijks bijgewerkte onderzoeksartikels uit nieuws.json.
   - #nieuws-kort: de 3 nieuwste (startpagina)
   - #nieuws-lijst: alle artikels van de laatste 2 maanden (nieuws.html)
   Artikels ouder dan 2 maanden worden niet getoond. */
(function () {
  'use strict';
  var root = (document.currentScript && document.currentScript.getAttribute('data-root')) || '';
  var MAANDEN = ['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december'];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function datum(iso) { var d = new Date(iso + 'T12:00:00'); return isNaN(d) ? esc(iso) : d.getDate() + ' ' + MAANDEN[d.getMonth()] + ' ' + d.getFullYear(); }
  function safeUrl(u) { return /^https:\/\//.test(u || '') ? u : '#'; }
  function kaart(it, kort) {
    return '<article class="nw">' +
      '<div class="nw-meta"><span class="nw-cat">' + esc(it.categorie) + '</span><span>' + esc(it.type) + '</span><span>' + datum(it.datum) + '</span></div>' +
      '<h3>' + esc(it.titel) + '</h3>' +
      '<p>' + esc(it.samenvatting) + '</p>' +
      (kort ? '' : '<p class="nw-bet"><b>Wat betekent dit?</b> ' + esc(it.betekenis) + '</p>') +
      '<p class="nw-src">Bron: <a href="' + esc(safeUrl(it.url)) + '" target="_blank" rel="noopener">' + esc(it.bron) + ' ↗</a></p>' +
    '</article>';
  }
  function toon(data) {
    var grens = new Date(); grens.setMonth(grens.getMonth() - 2);
    var items = (data.items || []).filter(function (it) { var d = new Date(it.datum + 'T12:00:00'); return !isNaN(d) && d >= grens; })
      .sort(function (a, b) { return a.datum < b.datum ? 1 : -1; });
    var kort = document.getElementById('nieuws-kort'), lijst = document.getElementById('nieuws-lijst');
    var tel = document.getElementById('nieuws-aantal'), upd = document.getElementById('nieuws-bijgewerkt');
    if (tel) tel.textContent = items.length;
    if (upd && data.bijgewerkt) upd.textContent = datum(data.bijgewerkt);
    if (kort) {
      if (!items.length) { var blok = document.getElementById('nieuws-blok'); if (blok) blok.hidden = true; return; }
      kort.innerHTML = items.slice(0, 3).map(function (it) { return kaart(it, true); }).join('');
    }
    if (lijst) {
      var filt = document.getElementById('nieuws-filter'), cats = ['Alles'];
      items.forEach(function (it) { if (cats.indexOf(it.categorie) < 0) cats.push(it.categorie); });
      function render(cat) {
        var sel = items.filter(function (it) { return cat === 'Alles' || it.categorie === cat; });
        lijst.innerHTML = sel.length ? sel.map(function (it) { return kaart(it, false); }).join('') : '<p class="nw-leeg">Er zijn op dit moment geen recente artikels. Kom binnenkort terug.</p>';
      }
      if (filt) {
        filt.innerHTML = cats.map(function (c, i) { return '<button type="button" aria-pressed="' + (i === 0) + '">' + esc(c) + '</button>'; }).join('');
        filt.addEventListener('click', function (e) {
          var b = e.target.closest('button'); if (!b) return;
          [].forEach.call(filt.children, function (x) { x.setAttribute('aria-pressed', x === b); });
          render(b.textContent);
        });
      }
      render('Alles');
    }
  }
  function fout() {
    var blok = document.getElementById('nieuws-blok'); if (blok) blok.hidden = true;
    var lijst = document.getElementById('nieuws-lijst'); if (lijst) lijst.innerHTML = '<p class="nw-leeg">De artikels konden niet geladen worden. Probeer het later opnieuw.</p>';
  }
  fetch(root + 'nieuws.json', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(toon).catch(fout);
})();
