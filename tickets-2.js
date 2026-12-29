// Lecture des tickets de caisse. Tout se passe sur le téléphone : aucune photo ni aucun prix ne part ailleurs.
const sansAccent = t => t.toUpperCase().replaceAll("Œ","OE").normalize("NFD").replace(/[\u0300-\u036f]/g,"");
// Comment chaque ingrédient peut s'écrire sur un ticket, du plus précis au plus général.
const MOTS = [
  ["cacahuete",/BEURRE.*CACAH|PEANUT/],["coco",/LAIT.*COCO/],["corail",/LENT.*CORAIL/],["lentilles",/LENTILLE/],["patate",/PATATE.*DOUCE/],["choufleur",/CHOU[X]?.?FLEUR/],
  ["hverts",/HARICOT.*VERT|H\.? ?VERT/],["rouges",/HARICOT.*ROUGE/],["hblancs",/HARICOT.*BLANC/],["ppois",/PETITS? POIS|PTS? POIS/],["pois",/POIS CHICHE/],
  ["butternut",/BUTTERNUT/],["fblanc",/FROMAGE BLANC|FROM.? BLANC/],["skyr",/SKYR/],["cottage",/COTTAGE/],["emmental",/EMMENTAL/],["mozza",/MOZZA/],["parmesan",/PARMESAN|PARMIGIANO/],["feta",/\bFETA\b/],["ricotta",/RICOTTA/],
  ["creme",/CREME.*(FRAICHE|LEG|15)|CR\.? ?FRAICHE/],["lait",/^LAIT\b|\bLAIT.*(ECR|UHT)/],["oeuf",/\bOE?UFS?\b/],
  ["saucisse",/KNACK|SAUCISSE.*(POULET|VOL)/],["cuisse",/CUISSE/],["poulet",/(FILET|FLT|BLANC|ESC).*POULET|POULET.*FILET/],["dinde",/DINDE/],["epinards",/EPINARD/],["jambon",/JAMBON/],["boeuf",/HACHE|BOEUF/],["porc",/MIGNON/],
  ["saumon",/SAUMON/],["colin",/COLIN/],["cabillaud",/CABILLAUD/],["crevettes",/CREVETTE/],["thon",/\bTHON\b/],["sardine",/SARDINE/],["maquereau",/MAQUEREAU/],["tofu",/TOFU/],
  ["nouilles",/NOUILLE/],["gnocchi",/GNOCCHI/],["tortilla",/WRAP|TORTILLA/],["bun",/BURGER/],["sarrasin",/SARRASIN/],["pain",/PAIN.*(MIE|COMPLET)|PDM/],["avoine",/AVOINE/],["riz",/\bRIZ\b/],["pates",/PENNE|PATES|COQUILLETTE|SPAGHETTI|FUSILLI/],["semoule",/COUSCOUS|SEMOULE/],["boulgour",/BOULG/],["quinoa",/QUINOA/],
  ["pdt",/POMMES? (DE )?TERRE|\bPDT\b/],["brocoli",/BROCOLI/],["mais",/\bMAIS\b/],["carotte",/CAROTTE/],["courgette",/COURGETTE/],["poivron",/POIVRON/],["poireau",/POIREAU/],["champi",/CHAMPIGNON/],["aubergine",/AUBERGINE/],["oignon",/OIGNON/],["chou",/\bCHOU BLANC/],["tomates",/(PULPE|CONCAS|PELEE).*TOMATE|TOMATES? (PELEE|CONCAS|PULPE)/],
  ["rouge",/FRUITS? ROUGE/],["mangue",/MANGUE/],["ananas",/ANANAS/],["avocat",/AVOCAT/],["banane",/BANANE/],["poire",/\bPOIRES?\b/],["orange",/\bORANGES?\b/],["kiwi",/KIWI/],["clem",/CLEMENTINE|MANDARINE/],["citron",/\bCITRONS?\b/],["pomme",/\bPOMMES?\b|PINK LADY/],
  ["noix",/CERNEAU|\bNOIX\b/],["amandes",/AMANDE/],["miel",/\bMIEL\b/],["choco",/CHOCO.*NOIR|TAB.*NOIR/],["huile",/HUILE.*OLIVE|H\.? ?OLIVE/]];
const PAS = /JUS|NECTAR|SODA|GLACE|BISCUIT|GATEAU|COMPOTE|YAOURT|CHIPS|SAVON|GEL |SHAMP|LESSIVE|PIZZA|SOUPE|VELOUTE|CONFITURE|SIROP|LIQUIDE|DESSERT|PANE|CREME DESSERT|SAUCE|TARTE|SALADE|VINAIGRE/;
const quoi = n => { const t = sansAccent(n); return PAS.test(t) && !/CHOCO.*NOIR|ANANAS/.test(t) ? "" : MOTS.find(([k,r]) => ING[k] && r.test(t))?.[0] || ""; };
const EGOUTTE = ["thon","sardine","maquereau","pois","rouges","hblancs","mais","ananas","mozza"];
const PRIX0 = Object.fromEntries(Object.entries(ING).map(([k,g]) => [k,g.p]));
function taille(n) { // quantité écrite dans le nom : 850G, 1KG, 6X1L, X10
  const t = sansAccent(n).replace(/,/g,"."), m = t.match(/(?:(\d+) ?X ?)?(\d+(?:\.\d+)?) ?(KG|GR?|CL|ML|L)\b/), x = t.match(/\bX ?(\d+)\b|\b(\d+) ?(?:OEUFS|PCES|PIECES|FRUITS)/);
  return {g:m ? (+m[1] || 1)*m[2]*({KG:1000,L:1000,CL:10}[m[3]] || 1) : 0,x:x ? +(x[1] || x[2]) : 0};
}
// Prix d'un ingrédient dans l'unité de l'appli (au kilo, au litre ou à la pièce), ou null si le ticket ne suffit pas.
function prixUnite(k,l) {
  const g = ING[k]; if (!g || !(l.p > 0)) return null; const w = g.w?.[0], t = taille(l.n), u = l.p/(l.q || 1); let p;
  if (l.kg) p = g.u === "pc" ? l.kg*(g.g || 100)/1000 : l.kg;
  else if (g.u === "pc") p = u/(t.x || (t.g && g.g ? Math.max(1,Math.round(t.g/g.g)) : 0) || w || 1);
  else { let s = t.g || w; if (!s) return null; if (EGOUTTE.includes(k) && w && s/w > .9 && s/w < 2.1) s = w; p = u/s*1000; }
  p = Math.round(p*1e4)/1e4; return p >= PRIX0[k]*.45 && p <= PRIX0[k]*2.2 ? p : null; // au-delà, la lecture est sans doute fausse
}
// Quantité achetée, pour remplir le placard.
function quantite(k,l) {
  const g = ING[k], w = g.w?.[0], t = taille(l.n), n = l.q || 1; if (!(l.p > 0)) return 0;
  if (l.kg) { const q = l.p/l.kg*1000; return Math.round(g.u === "pc" ? q/(g.g || 100) : q); }
  if (g.u === "pc") return n*(t.x || (t.g && g.g ? Math.max(1,Math.round(t.g/g.g)) : 0) || w || 1);
  if (EGOUTTE.includes(k) && w && (!t.g || (t.g/w > .9 && t.g/w < 2.1))) return n*w; return n*(t.g || w || 0);
}
function prixTickets(T) { // le ticket le plus récent donne le prix ; les autres ingrédients gardent le prix relevé en Drive
  const R = {}; for (const t of [...T].sort((a,b) => a.d < b.d ? -1 : a.d > b.d ? 1 : a.id-b.id)) for (const l of t.l) if (l.k) { const p = prixUnite(l.k,l); if (p) R[l.k] = {p,d:t.d}; }
  for (const k in ING) ING[k].p = R[k]?.p ?? PRIX0[k]; return R;
}
const nb = t => +t.replace(/\s/g,"").replace(",",".");
function lireTexte(txt,auj) { // texte du ticket → {d,total,l:[{n,p,q,kg,k}]}
  const L = txt.split(/\n/).map(x => x.replace(/[|_~«»"“”]/g," ").replace(/(\d)\s*[.,]\s*(\d)/g,"$1.$2").replace(/[—–]/g,"-").replace(/\s+/g," ").trim()).filter(Boolean);
  let d = "", total = 0, cb = 0, fini = false, nom = ""; const l = [];
  for (const x of L) for (const m of x.matchAll(/(\d{2})[\/.\-](\d{2})[\/.\-](20\d{2}|\d{2})(?!\d)/g)) { const a = m[3].length === 2 ? "20"+m[3] : m[3], v = `${a}-${m[2]}-${m[1]}`; if (!d && +m[2] >= 1 && +m[2] <= 12 && +m[1] >= 1 && +m[1] <= 31 && v <= auj && +a >= +auj.slice(0,4)-2) d = v; }
  for (const x of L) { const t = sansAccent(x), fin = x.match(/(-?)\s?(\d{1,4}\.\d{2})\s?(-?)\s*(?:€|E|EUR|C)?\s*[A-Z0-9*]?$/i), v = fin ? nb(fin[2])*(fin[1] || fin[3] ? -1 : 1) : null;
    if (/(TOTAL|A PAYER|MONTANT DU)/.test(t) && !/TVA|SOUS|REMISE|ECONOM|AVANTAGE|FIDEL|H\.?T\b|ARTICLE/.test(t)) { if (v > 0 && !total) total = v; if (v > 0 || l.length > 2) fini = true; continue; }
    if (/\b(CB|CARTE|ESPECES|EMV|VISA|TITRE|TICKET REST)/.test(t)) { if (v > 0) { cb = cb || v; fini = true; } nom = ""; continue; }
    if (fini || /TVA|SIRET|TEL|CAPITAL|CARREFOUR MARKET|CAISSE|MERCI|WWW|SOUS.?TOTAL|\d{2}:\d{2}/.test(t)) { nom = ""; continue; }
    const kg = x.match(/(\d+\.\d{2,3})\s*KG\s*[xX*×]?\s*(\d+\.\d{2})/i), q = !kg && x.match(/(?:^|\s)(\d{1,2})\s*[xX×*]\s*(\d+\.\d{2})/), propre = (kg ? x.slice(0,kg.index) : q ? x.slice(0,q.index) : fin ? x.slice(0,fin.index) : x).replace(/^[^A-Za-zÀ-ÿ0-9]+|[^A-Za-zÀ-ÿ0-9%)]+$/g,""), lettres = (propre.match(/[A-Za-zÀ-ÿ]/g) || []).length;
    if (kg || q) { const n = lettres > 2 ? propre : nom, p = v ?? (kg ? Math.round(nb(kg[1])*nb(kg[2])*100)/100 : q[1]*nb(q[2])), o = l.at(-1);
      const plus = kg ? {kg:nb(kg[2]),q:1} : {q:+q[1]};
      if (n) l.push({n,p,...plus}); else if (o && (Math.abs(o.p-p) < .02 || !fin)) Object.assign(o,plus);
      nom = ""; continue; }
    if (v === null) { nom = lettres > 2 ? propre : ""; continue; }
    if (lettres < 2) { if (nom) l.push({n:nom,p:v,q:1}); nom = ""; continue; }
    l.push({n:propre,p:/REMISE|REDUC|AVANTAGE|\bBON\b/.test(t) ? -Math.abs(v) : v,q:1}); nom = ""; }
  for (const x of l) { x.k = x.p > 0 ? quoi(x.n) : ""; x.p = Math.round(x.p*100)/100; }
  const s = Math.round(l.reduce((a,x) => a+x.p,0)*100)/100;
  return {d,total:total || cb || Math.max(0,s),lu:!!(total || cb),l};
}
// Photo : remise à l'endroit, réduite, puis nettoyée pour que les lettres ressortent.
async function chargePhoto(f) { const u = URL.createObjectURL(f); try { const i = new Image(); i.src = u; await i.decode(); return i; } finally { setTimeout(() => URL.revokeObjectURL(u),2000); } }
function toile(i,w,h) { const c = document.createElement("canvas"); c.width = w; c.height = h; c.getContext("2d",{willReadFrequently:true}).drawImage(i,0,0,w,h); return c; }
function reduite(i,max) { const w = i.naturalWidth || i.width, h = i.naturalHeight || i.height, r = Math.min(1,max/w,Math.sqrt(9e6/(w*h))); return toile(i,Math.round(w*r),Math.round(h*r)); }
function nette(i) {
  const c = reduite(i,1500), x = c.getContext("2d"), {width:w,height:h} = c, I = x.getImageData(0,0,w,h), D = I.data, z = 24, sw = Math.ceil(w/z), sh = Math.ceil(h/z), F = new Float32Array(sw*sh);
  for (let y = 0; y < sh; y++) for (let a = 0; a < sw; a++) { const H = []; for (let v = y*z; v < Math.min(h,y*z+z); v += 3) for (let u = a*z; u < Math.min(w,a*z+z); u += 3) { const p = (v*w+u)*4; H.push(D[p]*.3+D[p+1]*.59+D[p+2]*.11); } H.sort((m,n) => m-n); F[y*sw+a] = H[H.length*.85|0]; }
  const fond = (u,v) => { const a = Math.max(0,Math.min(sw-1.001,u/z-.5)), b = Math.max(0,Math.min(sh-1.001,v/z-.5)), i = a|0, j = b|0, s = a-i, t = b-j, n = Math.min(i+1,sw-1), m = Math.min(j+1,sh-1); return (F[j*sw+i]*(1-s)+F[j*sw+n]*s)*(1-t)+(F[m*sw+i]*(1-s)+F[m*sw+n]*s)*t; };
  for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) { const p = (v*w+u)*4, g = (D[p]*.3+D[p+1]*.59+D[p+2]*.11)/Math.max(30,fond(u,v)), o = Math.max(0,Math.min(255,(g-.45)/.45*255)); D[p] = D[p+1] = D[p+2] = o; }
  x.putImageData(I,0,0); return c;
}
let lecteur = null, suivi = null;
async function lirePhotos(P,avance) {
  suivi = avance; const base = new URL("ocr/",document.baseURI).href;
  if (!window.Tesseract) await new Promise((ok,non) => { const s = document.createElement("script"); s.src = base+"tesseract.min.js"; s.onload = ok; s.onerror = non; document.head.append(s); });
  lecteur ??= Tesseract.createWorker("fra",1,{workerPath:base+"worker.min.js",corePath:base+"tesseract-core-simd-lstm.wasm.js",langPath:base.slice(0,-1),workerBlobURL:false,cacheMethod:"none",logger:m => { if (m.status === "recognizing text") suivi?.(m.progress); }}).then(async w => { await w.setParameters({tessedit_pageseg_mode:"4",preserve_interword_spaces:"1"}); return w; });
  try { const w = await lecteur, T = []; for (const [n,i] of P.entries()) { suivi = p => avance((n+p)/P.length); T.push((await w.recognize(nette(i),{rotateAuto:true})).data.text); } return T.join("\n"); }
  catch (e) { lecteur = null; throw e; }
}
// Photos des tickets : gardées dans la base du téléphone, à part du reste car elles sont lourdes.
const base = () => new Promise((ok,non) => { const r = indexedDB.open("repas-tickets",1); r.onupgradeneeded = () => r.result.createObjectStore("photos"); r.onsuccess = () => ok(r.result); r.onerror = () => non(r.error); });
async function photos(mode,f) { const d = await base(); try { return await new Promise((ok,non) => { const t = d.transaction("photos",mode), r = f(t.objectStore("photos")); t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => non(t.error); }); } finally { d.close(); } }
const gardePhotos = (id,L) => photos("readwrite",s => s.put(L,id)), prendPhotos = id => photos("readonly",s => s.get(id)), jettePhotos = id => photos("readwrite",s => s.delete(id));
if (typeof module !== "undefined") module.exports = {quantite,lireTexte,quoi,prixUnite,prixTickets,taille};
