
/* Strong's Concordance — shared app.js */
const UI = {
  en: {
    site:    "Strong's Exhaustive Concordance",
    sub:     "Biblical Hebrew & Greek Lexicon — Trilingual Edition",
    lang:    "Language:",
    home:    "Home",
    heb:     "Hebrew",
    grk:     "Greek",
    all:     "All",
    ph:      "Search number, transliteration or meaning\u2026",
    sh:      "Hebrew Lexicon",
    sg:      "Greek Lexicon",
    lblLex:  "Word Summary",
    lblSt:   "Strong\u2019s Concordance",
    lblNasb: "NAS Exhaustive Concordance",
    lblBdb:  "Brown-Driver-Briggs",
    lblThayer:"Thayer\u2019s Greek Lexicon",
    fPOS:    "Part of Speech",
    fPron:   "Pronunciation",
    fPhonet: "Phonetic Spelling",
    fKJV:    "KJV Translation",
    fNASB:   "NASB Translation",
    fOrigin: "Word Origin",
    prev:    "\u25c4 Previous",
    nxt:     "Next \u25ba",
    foot:    "Strong\u2019s Exhaustive Concordance (1890) \u2014 Public Domain. Trilingual: English \u00b7 Latvian \u00b7 Russian."
  },
  lv: {
    site:    "Stronga Izsme\u013co\u0161\u0101 Konkordance",
    sub:     "B\u012bbeles ebreju un grie\u0137u leksikons \u2014 Tr\u012bsvalod\u012bgais izdevums",
    lang:    "Valoda:",
    home:    "S\u0101kums",
    heb:     "Ebreju",
    grk:     "Grie\u0137u",
    all:     "Visi",
    ph:      "Mekl\u0113t p\u0113c numura, transliter\u0101cijas vai noz\u012bmes\u2026",
    sh:      "Ebreju leksikons",
    sg:      "Grie\u0137u leksikons",
    lblLex:  "V\u0101rda kopsavilkums",
    lblSt:   "Stronga konkordance",
    lblNasb: "NAS izsme\u013co\u0161\u0101 konkordance",
    lblBdb:  "Brown-Driver-Briggs leksikons",
    lblThayer:"Teiera grie\u0137u leksikons",
    fPOS:    "Runas da\u013ca",
    fPron:   "Izruna",
    fPhonet: "Fon\u0113tisk\u0101 pareizrakst\u012bba",
    fKJV:    "KJV tulkojums",
    fNASB:   "NASB tulkojums",
    fOrigin: "V\u0101rda izcelsme",
    prev:    "\u25c4 Iepriek\u0161\u0113jais",
    nxt:     "N\u0101kamais \u25ba",
    foot:    "Stronga izsme\u013co\u0161\u0101 konkordance (1890) \u2014 Publiskais dom\u0113ns. Tr\u012bsvalod\u012bgais: ang\u013cu \u00b7 latvie\u0161u \u00b7 krievu."
  },
  ru: {
    site:    "\u041f\u043e\u043b\u043d\u044b\u0439 \u043a\u043e\u043d\u043a\u043e\u0440\u0434\u0430\u043d\u0441 \u0421\u0442\u0440\u043e\u043d\u0433\u0430",
    sub:     "\u0411\u0438\u0431\u043b\u0435\u0439\u0441\u043a\u0438\u0439 \u0435\u0432\u0440\u0435\u0439\u0441\u043a\u043e-\u0433\u0440\u0435\u0447\u0435\u0441\u043a\u0438\u0439 \u043b\u0435\u043a\u0441\u0438\u043a\u043e\u043d \u2014 \u0422\u0440\u0451\u0445\u044a\u044f\u0437\u044b\u0447\u043d\u043e\u0435 \u0438\u0437\u0434\u0430\u043d\u0438\u0435",
    lang:    "\u042f\u0437\u044b\u043a:",
    home:    "\u0413\u043b\u0430\u0432\u043d\u0430\u044f",
    heb:     "\u0418\u0432\u0440\u0438\u0442",
    grk:     "\u0413\u0440\u0435\u0447\u0435\u0441\u043a\u0438\u0439",
    all:     "\u0412\u0441\u0435",
    ph:      "\u041f\u043e\u0438\u0441\u043a \u043f\u043e \u043d\u043e\u043c\u0435\u0440\u0443, \u0442\u0440\u0430\u043d\u0441\u043b\u0438\u0442\u0435\u0440\u0430\u0446\u0438\u0438 \u0438\u043b\u0438 \u0437\u043d\u0430\u0447\u0435\u043d\u0438\u044e\u2026",
    sh:      "\u0415\u0432\u0440\u0435\u0439\u0441\u043a\u0438\u0439 \u043b\u0435\u043a\u0441\u0438\u043a\u043e\u043d",
    sg:      "\u0413\u0440\u0435\u0447\u0435\u0441\u043a\u0438\u0439 \u043b\u0435\u043a\u0441\u0438\u043a\u043e\u043d",
    lblLex:  "\u0421\u0432\u043e\u0434\u043a\u0430 \u0441\u043b\u043e\u0432\u0430",
    lblSt:   "\u041a\u043e\u043d\u043a\u043e\u0440\u0434\u0430\u043d\u0441 \u0421\u0442\u0440\u043e\u043d\u0433\u0430",
    lblNasb: "\u041a\u043e\u043d\u043a\u043e\u0440\u0434\u0430\u043d\u0441 NAS",
    lblBdb:  "\u041b\u0435\u043a\u0441\u0438\u043a\u043e\u043d \u0411\u0440\u0430\u0443\u043d\u0430-\u0414\u0440\u0430\u0439\u0432\u0435\u0440\u0430-\u0411\u0440\u0438\u0433\u0433\u0441\u0430",
    lblThayer:"\u0413\u0440\u0435\u0447\u0435\u0441\u043a\u0438\u0439 \u043b\u0435\u043a\u0441\u0438\u043a\u043e\u043d \u0422\u0435\u0439\u0435\u0440\u0430",
    fPOS:    "\u0427\u0430\u0441\u0442\u044c \u0440\u0435\u0447\u0438",
    fPron:   "\u041f\u0440\u043e\u0438\u0437\u043d\u043e\u0448\u0435\u043d\u0438\u0435",
    fPhonet: "\u0424\u043e\u043d\u0435\u0442\u0438\u0447\u0435\u0441\u043a\u043e\u0435 \u043d\u0430\u043f\u0438\u0441\u0430\u043d\u0438\u0435",
    fKJV:    "\u041f\u0435\u0440\u0435\u0432\u043e\u0434 KJV",
    fNASB:   "\u041f\u0435\u0440\u0435\u0432\u043e\u0434 NASB",
    fOrigin: "\u041f\u0440\u043e\u0438\u0441\u0445\u043e\u0436\u0434\u0435\u043d\u0438\u0435 \u0441\u043b\u043e\u0432\u0430",
    prev:    "\u25c4 \u041f\u0440\u0435\u0434\u044b\u0434\u0443\u0449\u0435\u0435",
    nxt:     "\u0421\u043b\u0435\u0434\u0443\u044e\u0449\u0435\u0435 \u25ba",
    foot:    "\u0418\u0441\u0447\u0435\u0440\u043f\u044b\u0432\u0430\u044e\u0449\u0438\u0439 \u043a\u043e\u043d\u043a\u043e\u0440\u0434\u0430\u043d\u0441 \u0421\u0442\u0440\u043e\u043d\u0433\u0430 (1890) \u2014 \u041e\u0431\u0449\u0435\u0441\u0442\u0432\u0435\u043d\u043d\u043e\u0435 \u0434\u043e\u0441\u0442\u043e\u044f\u043d\u0438\u0435. \u0422\u0440\u0451\u0445\u044a\u044f\u0437\u044b\u0447\u043d\u043e\u0435: \u0430\u043d\u0433\u043b\u0438\u0439\u0441\u043a\u0438\u0439 \u00b7 \u043b\u0430\u0442\u044b\u0448\u0441\u043a\u0438\u0439 \u00b7 \u0440\u0443\u0441\u0441\u043a\u0438\u0439."
  }
};

function getLang(){ return localStorage.getItem('sl') || 'lv'; }
function setLang(l){
  localStorage.setItem('sl', l);
  document.querySelectorAll('.lbtn').forEach(b => b.classList.toggle('on', b.dataset.lang === l));
  if (typeof renderPage === 'function') renderPage(l);
  if (typeof onLangChange === 'function') onLangChange(l);
}
function toggleSec(hd){
  const b = hd.nextElementSibling;
  const a = hd.querySelector('.sec-toggle');
  b.classList.toggle('open');
  if (a) a.classList.toggle('open');
}

/* Bībeles tulkojumos (GL8R, GL9, RST_R, RST_M): šķirkļa lapā rāda, kā vārds tulkots, ar saitēm uz starpvārdu tekstu (../gl8r/) */
document.addEventListener('DOMContentLoaded', () => {
  const m = /\/(?:hebrew|greek)\/([HG])(\d+)\.html$/.exec(location.pathname), at = document.querySelector('.lex-box');
  if (!m || !at) return;
  const id = m[1] + m[2], T = {
    lv: ['Bībeles tulkojumos', 'Atvērt starpvārdu Bībelē', 'atsevišķi netulkots'],
    en: ['In Bible translations (Latvian, Russian)', 'Open in the interlinear Bible', 'not translated separately'],
    ru: ['В переводах Библии', 'Открыть в подстрочной Библии', 'отдельно не переведено']
  };
  // pamatvārdnīcas rindā skaits ir 2. vietā aiz šķirkļa; pārējo tulkojumu failos kārtība ir tā pati
  const V = [['GL8R', '', '', 'lv'], ['GL9', 'gl9/', '@gl9', 'lv'], ['RST_R', 'rst_r/', '@rst_r', 'ru'], ['RST_M', 'rst_m/', '@rst_m', 'ru']];
  const f = 'dict/' + m[1] + Math.floor(m[2] / 200) + '.json';
  Promise.all(V.map(v => fetch('../gl8r/' + v[1] + f).then(r => r.json()).then(a => a.find(x => x[0] === id)).catch(() => null))).then(R => {
    const first = R.find(e => e && e[2]);
    if (!first) return;
    const box = document.createElement('div');
    box.className = 'sec-block';
    const draw = () => {
      const t = T[localStorage.getItem('sl') || 'en'] || T.en, h = document.createElement('div'), b = document.createElement('div');
      h.className = 'sec-header'; h.style.cursor = 'default';
      const s = document.createElement('span'); s.className = 'sec-header-title'; s.textContent = t[0] + ' · ' + first[2] + '×'; h.append(s);
      b.className = 'sec-body open';
      R.forEach((e, i) => {
        if (!e || !e[2]) return;
        const p = document.createElement('p'), n = document.createElement('strong'), w = document.createElement('span'), a = document.createElement('a');
        p.className = 'bdb-text';
        n.textContent = V[i][0] + ': ';
        w.lang = V[i][3];
        w.textContent = e[4].slice(0, 12).map(r => r[0] + ' (' + r[1] + ')').join(', ');
        a.href = '../gl8r/index.html#' + id.toLowerCase() + V[i][2]; a.textContent = t[1];
        p.append(n, w, (e[3] ? (e[4].length ? ', ' : '') + t[2] + ' (' + e[3] + ')' : '') + '. ', a);
        b.append(p);
      });
      box.replaceChildren(h, b);
    };
    draw(); at.after(box);
    document.addEventListener('click', ev => { if (ev.target.closest('.lbtn')) draw(); });
  }).catch(() => {});
});
