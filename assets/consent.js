/* Cookiekeuze voor jochenhollebosch.be
   - Toont bij het eerste bezoek een venster dat eerst beantwoord moet worden.
   - Noodzakelijk: de keuze zelf (lokale opslag, 6 maanden).
   - Externe inhoud (enkel met toestemming): Google Fonts en het agendavenster van Cal.com.
   - Zonder toestemming werkt alles: systeemlettertypen, en "Consultatie boeken" opent cal.com in een nieuw tabblad. */
(function () {
  'use strict';
  var KEY = 'jh-consent', VERSION = 1, MAX_AGE = 182 * 864e5;
  var root = (document.currentScript && document.currentScript.getAttribute('data-root')) || '';
  var mem = null;

  function load() {
    var raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) { raw = mem; }
    try {
      var c = JSON.parse(raw || 'null');
      if (!c || c.v !== VERSION || typeof c.ext !== 'boolean' || !c.ts || Date.now() - c.ts > MAX_AGE) return null;
      return c;
    } catch (e) { return null; }
  }
  function save(ext) {
    var c = { v: VERSION, ext: !!ext, ts: Date.now() }, raw = JSON.stringify(c);
    try { localStorage.setItem(KEY, raw); } catch (e) { mem = raw; }
    apply(c);
    close();
  }

  var fontsOn = false, calOn = false;
  function apply(c) {
    if (!c || !c.ext) return; // intrekken: bij de volgende pagina worden ze niet meer geladen
    if (!fontsOn) {
      fontsOn = true;
      ['https://fonts.googleapis.com', 'https://fonts.gstatic.com'].forEach(function (h) {
        var l = document.createElement('link'); l.rel = 'preconnect'; l.href = h; if (h.indexOf('gstatic') > 0) l.crossOrigin = ''; document.head.appendChild(l);
      });
      var f = document.createElement('link'); f.rel = 'stylesheet';
      f.href = 'https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600&family=Manrope:wght@400;500;600;700&display=swap';
      document.head.appendChild(f);
    }
    if (!calOn && document.querySelector('[data-cal-link]')) {
      calOn = true;
      (function (C, A, L) { var p = function (a, ar) { a.q.push(ar); }; var d = C.document; C.Cal = C.Cal || function () { var cal = C.Cal; var ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement('script')).src = A; cal.loaded = true; } if (ar[0] === L) { var api = function () { p(api, arguments); }; var namespace = ar[1]; api.q = api.q || []; if (typeof namespace === 'string') { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ['initNamespace', namespace]); } else p(cal, ar); return; } p(cal, ar); }; })(window, 'https://app.cal.com/embed/embed.js', 'init');
      window.Cal('init', { origin: 'https://cal.com' });
      window.Cal('ui', { theme: 'light', hideEventTypeDetails: false, layout: 'month_view', cssVarsPerTheme: { light: { 'cal-brand': '#307672', 'cal-brand-emphasis': '#173f3c', 'cal-brand-text': '#ffffff', 'cal-bg': '#ffffff', 'cal-bg-muted': '#eaf1ed', 'cal-bg-subtle': '#eaf1ed', 'cal-text': '#18211f', 'cal-text-emphasis': '#173f3c', 'cal-border-booker': '#dde6e1' } } });
    }
  }

  var CSS = '' +
    '.jc-back{position:fixed;inset:0;z-index:1000;background:rgba(16,48,46,.55);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);display:grid;place-items:center;padding:16px}' +
    '.jc-back[hidden]{display:none}' +
    '.jc-box{background:#fff;color:#18211f;width:min(620px,100%);max-height:calc(100vh - 32px);display:flex;flex-direction:column;border-radius:24px;box-shadow:0 30px 80px rgba(0,0,0,.25);font:15px/1.6 var(--sans,system-ui,sans-serif);overflow:hidden}' +
    '.jc-head{padding:26px 28px 6px}' +
    '.jc-top{display:flex;align-items:center;gap:12px;margin-bottom:14px}' +
    '.jc-top img{width:44px;height:44px}' +
    '.jc-top span{font:500 17px var(--serif,Georgia,serif);color:#173f3c;line-height:1.15}.jc-top small{display:block;font:12.5px var(--sans,system-ui,sans-serif);color:#55635f}' +
    '.jc-box h2{font:400 26px/1.15 var(--serif,Georgia,serif);color:#173f3c;margin:0 0 10px}' +
    '.jc-box p{margin:0 0 10px;color:#3d4a46}' +
    '.jc-links{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:14px;margin:4px 0 6px}.jc-links a{color:#307672;font-weight:600}' +
    '.jc-scroll{overflow:auto;padding:4px 28px 8px}' +
    '.jc-item{border-top:1px solid #dde6e1;padding:14px 0}' +
    '.jc-row{display:flex;gap:14px;align-items:center}.jc-row div{flex:1}' +
    '.jc-row h3{font:600 15.5px var(--sans,system-ui,sans-serif);margin:0;color:#18211f}.jc-row p{margin:2px 0 0;font-size:14px;color:#55635f}' +
    '.jc-sw{position:relative;width:46px;height:26px;flex:none}.jc-sw input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}' +
    '.jc-sw span{pointer-events:none;position:absolute;inset:0;border-radius:99px;background:#c9d6d0;transition:background .2s}.jc-sw span::after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.2);transition:transform .2s}' +
    '.jc-sw input:checked+span{background:#307672}.jc-sw input:checked+span::after{transform:translateX(20px)}.jc-sw input:disabled+span{opacity:.6}.jc-sw input:focus-visible+span{outline:2.5px solid #307672;outline-offset:3px}' +
    '.jc-det{font-size:13.5px;color:#55635f;margin:8px 0 0}' +
    '.jc-act{display:flex;flex-wrap:wrap;gap:10px;padding:16px 28px 24px;border-top:1px solid #dde6e1;background:#fbfcfb}' +
    '.jc-act button{flex:1 1 150px;min-height:46px;border-radius:999px;font:600 15px var(--sans,system-ui,sans-serif);cursor:pointer;border:1.5px solid #307672;background:#fff;color:#307672}' +
    '.jc-act button:hover{background:#eaf1ed}.jc-act .jc-all{background:#307672;color:#fff}.jc-act .jc-all:hover{background:#173f3c;border-color:#173f3c}' +
    '.jc-act .jc-save{display:none}.jc-box.custom .jc-save{display:block}.jc-box.custom .jc-cust{display:none}.jc-box:not(.custom) .jc-scroll{display:none}' +
    'body.jc-lock{overflow:hidden}' +
    '@media(max-width:520px){.jc-head{padding:22px 20px 4px}.jc-scroll{padding:4px 20px 8px}.jc-act{padding:14px 20px 20px}.jc-box h2{font-size:23px}}';

  var HTML = '' +
    '<div class="jc-box" role="dialog" aria-modal="true" aria-labelledby="jc-title">' +
      '<div class="jc-head">' +
        '<div class="jc-top"><img src="' + root + 'img/symbool.png" alt=""><span>Jochen Hollebosch<small>Osteopathie &amp; acupunctuur · Stekene</small></span></div>' +
        '<h2 id="jc-title">Cookies op deze website</h2>' +
        '<p>Deze website gebruikt zo weinig cookies als mogelijk. We houden geen statistieken bij en tonen geen advertenties. <b>Noodzakelijke</b> opslag onthoudt alleen uw cookiekeuze en kan niet geweigerd worden.</p>' +
        '<p>Alleen met uw toestemming laden we <b>externe inhoud</b>: lettertypen van Google Fonts en het agendavenster van Cal.com om online een afspraak te maken. Google en Cal.com ontvangen dan uw IP-adres. Weigert u, dan werkt de website gewoon: u ziet de lettertypen van uw toestel en de agenda opent in een nieuw tabblad.</p>' +
        '<p>U kunt uw keuze altijd wijzigen via "Cookie-instellingen" onderaan elke pagina. Verantwoordelijke: Jochen Hollebosch.</p>' +
        '<div class="jc-links"><a href="' + root + 'privacybeleid.html">Privacybeleid</a><a href="' + root + 'cookiebeleid.html">Cookiebeleid</a></div>' +
      '</div>' +
      '<div class="jc-scroll">' +
        '<div class="jc-item"><div class="jc-row"><div><h3>Noodzakelijk</h3><p>Uw cookiekeuze onthouden en de website veilig tonen.</p></div><label class="jc-sw"><input type="checkbox" checked disabled aria-label="Noodzakelijk, altijd aan"><span></span></label></div>' +
          '<p class="jc-det">Wordt bewaard in uw eigen browser, 6 maanden. Er wordt niets naar ons verstuurd.</p></div>' +
        '<div class="jc-item"><div class="jc-row"><div><h3>Externe inhoud</h3><p>Lettertypen van Google Fonts en het agendavenster van Cal.com.</p></div><label class="jc-sw"><input type="checkbox" id="jc-ext" aria-label="Externe inhoud toestaan"><span></span></label></div>' +
          '<p class="jc-det">Aanbieders: Google Ireland Ltd (lettertypen) en Cal.com, Inc. (online agenda). Beide ontvangen uw IP-adres en browsergegevens. Cal.com kan in het agendavenster gegevens in uw browser bewaren die nodig zijn om de agenda te tonen.</p></div>' +
      '</div>' +
      '<div class="jc-act"><button type="button" class="jc-none">Alles weigeren</button><button type="button" class="jc-cust">Aanpassen</button><button type="button" class="jc-save">Keuze opslaan</button><button type="button" class="jc-all">Alles aanvaarden</button></div>' +
    '</div>';

  var back, box, lastFocus;
  function build() {
    if (back) return;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    back = document.createElement('div'); back.className = 'jc-back'; back.hidden = true; back.innerHTML = HTML;
    document.body.appendChild(back);
    box = back.querySelector('.jc-box');
    back.querySelector('.jc-none').onclick = function () { save(false); };
    back.querySelector('.jc-all').onclick = function () { save(true); };
    back.querySelector('.jc-cust').onclick = function () { box.classList.add('custom'); back.querySelector('#jc-ext').focus(); };
    back.querySelector('.jc-save').onclick = function () { save(back.querySelector('#jc-ext').checked); };
    back.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && load()) { close(); return; }
      if (e.key !== 'Tab') return;
      var f = [].slice.call(box.querySelectorAll('a,button,input:not([disabled])')).filter(function (x) { return x.offsetParent; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });
  }
  function open(custom) {
    build();
    var c = load();
    back.querySelector('#jc-ext').checked = !!(c && c.ext);
    box.classList.toggle('custom', !!custom);
    lastFocus = document.activeElement;
    back.hidden = false; document.body.classList.add('jc-lock');
    var b = back.querySelector(custom ? '#jc-ext' : '.jc-all'); if (b) b.focus();
  }
  function close() {
    if (!back) return;
    back.hidden = true; document.body.classList.remove('jc-lock');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function init() {
    var c = load();
    if (c) apply(c); else open(false);
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('.open-consent');
      if (t) { e.preventDefault(); open(true); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
