// Dessine chaque plat vu de dessus, à partir de ses ingrédients. dessin(recette) et vignette(ingrédient) rendent une image SVG.
{
const hasard = t => { let s = 7; for (const c of t) s = (s*31+c.charCodeAt(0))>>>0; return () => { s = (s*1664525+1013904223)>>>0; return s/4294967296; }; };
const f = x => x.toFixed(1), g = (x,y,a,h,s = 1) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${a|0}) scale(${s})">${h}</g>`;
const rond = (c,b,r) => `<circle r="${r}" fill="${b}"/><circle r="${r*.8}" fill="${c}"/>`;
const pave = (c,o,w,h,r = 2) => `<rect x="${-w/2}" y="${-h/2+1.4}" width="${w}" height="${h}" rx="${r}" fill="${o}"/><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const ov = (c,a,b,o) => (o ? `<ellipse cy="1" rx="${a}" ry="${b}" fill="${o}"/>` : "")+`<ellipse rx="${a}" ry="${b}" fill="${c}"/>`;
const agrume = (c,b) => rond(c,b,8.5)+[0,60,120].map(a => `<path d="M-6.6 0H6.6" transform="rotate(${a})" stroke="#fff3d6" stroke-width="1.1"/>`).join("");
const grain = (c,o) => `<ellipse rx="2.7" ry="1.2" fill="${o}" cy=".7"/><ellipse rx="2.7" ry="1.2" fill="${c}"/>`;
const poisson = (c,o,l) => `<path d="M-20 2C-14-9 8-11 20-3 21 2 18 8 8 9-4 11-16 10-20 2Z" fill="${o}" transform="translate(0 1.8)"/><path d="M-20 2C-14-9 8-11 20-3 21 2 18 8 8 9-4 11-16 10-20 2Z" fill="${c}"/>`+[-10,-3,4,11].map(x => `<path d="M${x}-6q4 6 0 13" fill="none" stroke="${l}" stroke-width="1.5"/>`).join("");
const viande = (c,o) => `<path d="M-9-3C-7-8 6-8 9-3 11 3 5 7-2 6-9 6-11 1-9-3Z" fill="${o}" transform="translate(0 1.6)"/><path d="M-9-3C-7-8 6-8 9-3 11 3 5 7-2 6-9 6-11 1-9-3Z" fill="${c}"/><path d="M-5-3l4 6M1-4l4 6" stroke="${o}" stroke-width="1.6" stroke-linecap="round"/>`;
// [dessin, nombre de morceaux, étalement]. Les ingrédients de FOND colorent le plat ou le bol.
const D = {
 oeuf:[`<path d="M-11 0C-12-8-4-12 3-10 11-9 13-1 10 5 6 12-9 11-11 0Z" fill="#fff" stroke="#d5d9cf" stroke-width=".8"/><circle r="5" fill="#ffb400"/><circle cx="-1.5" cy="-1.5" r="1.4" fill="#ffe08a"/>`,2,12],
 banane:[rond("#fff0b0","#f2cf55",6.5)+`<circle r="1.5" fill="#dcb94a"/>`,6,14],
 kiwi:[rond("#8ecb3a","#7a5a34",8)+`<circle r="2.2" fill="#f0f7cf"/>`+[0,45,90,135,180,225,270,315].map(a => `<circle cx="3.8" r=".7" fill="#26351a" transform="rotate(${a})"/>`).join(""),3,13],
 orange:[agrume("#ff9d2e","#f07d00"),3,13],clem:[agrume("#ff8b2b","#e96a00"),3,13],citron:[agrume("#ffe14a","#f0c400"),1,8],
 pomme:[`<path d="M-8 3A8 8 0 0 1 8 3Z" fill="#d23b2f"/><path d="M-7 3A7 6 0 0 1 7 3Z" fill="#fff4cf"/>`,5,14],
 poire:[`<path d="M0-10C4-10 3-4 6 1 9 8 3 10 0 10-3 10-9 8-6 1-3-4-4-10 0-10Z" fill="#b9c24a"/><path d="M0-7.500C2.5-7 2-3 4 1 6 6 2 7.5 0 7.5-2 7.5-6 6-4 1-2-3-2.5-7 0-7.500Z" fill="#fbf6d5"/>`,3,12],
 rouge:[`<circle r="3.6" fill="#a3143f"/><circle cx="-1" cy="-1" r="1.1" fill="#ef7a9b"/>`,10,14],
 noix:[ov("#c5935a",4,3,"#8b5f33")+`<path d="M-3 0h6" stroke="#8b5f33"/>`,5,14],amandes:[ov("#b8713a",4.4,2.5,"#8a4f24"),6,15],
 cacahuete:[`<path d="M-10 0C-8-7 0-4 4-7 11-7 11 2 5 5-2 8-11 7-10 0Z" fill="#b9762f"/><path d="M-5-1q5-3 9 0" stroke="#dba35c" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,1,8],
 choco:[pave("#5a3220","#331a10",5,5,1),6,14],miel:[`<path d="M-12 0q4-7 8 0t8 0 8 0" fill="none" stroke="#f2a51e" stroke-width="2.6" stroke-linecap="round"/>`,1,6],
 avoine:[grain("#e8c98d","#c39b57"),34,18],riz:[grain("#fff7e2","#d9c59a"),46,17],semoule:[`<circle r="1.3" fill="#efc65a"/>`,60,16],boulgour:[`<circle r="1.7" fill="#c9944a"/>`,48,16],
 pates:[pave("#e9b04c","#bd8128",12,4,2),16,17],nouilles:[`<path d="M-13 0q4-7 8 0t8 0 8 0" fill="none" stroke="#e8b954" stroke-width="2.6" stroke-linecap="round"/>`,14,13],
 gnocchi:[ov("#f3dca0",5,3.6,"#cfae62"),13,16],tortilla:[`<path d="M-20 6A20 19 0 0 1 20 6Z" fill="#c79c58"/><path d="M-20 4A20 19 0 0 1 20 4Z" fill="#eed4a0"/><circle cx="-7" cy="-4" r="2" fill="#c98f4c"/><circle cx="5" cy="-8" r="1.6" fill="#c98f4c"/><circle cx="9" cy="-1" r="1.8" fill="#c98f4c"/>`,2,12],
 pain:[`<path d="M-11 10V-3C-15-11-6-13 0-13S15-11 11-3V10Z" fill="#8a5426"/><path d="M-9 8V-3C-12-9-5-11 0-11S12-9 9-3V8Z" fill="#dda864"/>`,2,14],
 pdt:[pave("#f7d56a","#cfa437",8,7,2),9,15],patate:[pave("#f3853c","#c25c1b",8,7,2),9,15],butternut:[pave("#f9ac45","#cf7f1c",8,7,2),9,15],
 tofu:[pave("#f6e7c4","#c99f5c",8,8,1.5),7,14],feta:[pave("#fff","#d9d5c6",5,5,1),7,15],mozza:[ov("#fffdf4",6.5,5.5,"#dcd6c2"),4,14],emmental:[`<path d="M-5 0q5-3 10 0" stroke="#ffd257" stroke-width="2" fill="none" stroke-linecap="round"/>`,11,14],parmesan:[`<path d="M-4 0L4-2 3 1Z" fill="#fbe7a6"/>`,10,15],
 poulet:[viande("#e6a75c","#b06f2b"),5,14],dinde:[viande("#e2ae7e","#a9693a"),5,14],porc:[viande("#dc9a80","#a35a43"),5,14],
 cuisse:[`<path d="M-15-2C-15-12 0-13 6-5 9-1 14 0 20 3L18 7C12 6 6 7 2 8-8 12-15 7-15-2Z" fill="#8f4d18"/><path d="M-14-3C-13-11 0-12 5-5 8-1 12 0 16 2 10 5 5 5 1 6-8 9-15 5-14-3Z" fill="#cd7c2f"/><circle cx="20" cy="4.5" r="3" fill="#fff3dc"/>`,1,3],
 boeuf:[`<path d="M-4 0C-4-4 3-5 4-1 6 3-3 5-4 0Z" fill="#7a3a25"/><circle cx="-.8" cy="-1" r="1.1" fill="#b06a4c"/>`,18,15],
 saumon:[poisson("#ff8d66","#d9603b","#ffd0bd"),1,3],colin:[poisson("#fffaf0","#d8ccb6","#e2d8c6"),1,3],thon:[pave("#d9a48a","#a8745c",9,5,2),8,14],
 sardine:[`<path d="M-17 0C-8-6 6-6 13 0L19-4V4L13 0C6 6-8 6-17 0Z" fill="#7f95a6"/><path d="M-14-1C-7-4 4-4 10-1" stroke="#dbe6ee" stroke-width="1.8" fill="none"/><circle cx="-12" r="1.1" fill="#1f2b33"/>`,3,9],
 maquereau:[poisson("#c9b89c","#8e7d63","#5e6f78"),1,3],crevettes:[`<path d="M-5 5C-10-3-2-9 4-6 8-4 8 0 6 2" fill="none" stroke="#ff8f6b" stroke-width="5" stroke-linecap="round"/><path d="M-6-1l3 1M-2-6l1 3M4-6l-1 3" stroke="#fff" stroke-width="1.1"/>`,6,14],
 lentilles:[`<circle r="2.1" fill="#6d6a34"/><circle cx="-.5" cy="-.5" r=".8" fill="#a09c5c"/>`,34,15],corail:[`<circle r="2" fill="#f58a35"/>`,30,16],
 pois:[`<circle r="3.7" cy=".8" fill="#b98838"/><circle r="3.7" fill="#ecc378"/>`,14,15],rouges:[ov("#8e2436",4.4,2.8,"#5a1220"),14,15],hblancs:[ov("#fbf3dc",4.4,2.8,"#cfc19c"),14,15],
 brocoli:[`<path d="M-2 1h4l1 8h-6Z" fill="#a9cf7a"/><circle cx="-4.5" cy="-1" r="4.5" fill="#2f7d38"/><circle cx="4.5" cy="-1" r="4.5" fill="#2f7d38"/><circle cy="-5" r="5" fill="#3f9a48"/><circle cx="-2" cy="-6" r="1.2" fill="#7cc57f"/>`,5,14],
 epinards:[`<path d="M0-10C8-6 7 5 0 9-7 5-8-6 0-10Z" fill="#2c7a3d"/><path d="M0-7V9" stroke="#8fc98d" stroke-width="1.1"/>`,6,14],
 hverts:[`<path d="M-10 0q10-4 20 0" fill="none" stroke="#4f9a35" stroke-width="3.2" stroke-linecap="round"/>`,11,12],ppois:[`<circle r="3" cy=".7" fill="#4f8a26"/><circle r="3" fill="#8ccc44"/>`,16,15],mais:[`<rect x="-2" y="-2" width="4" height="4" rx="1.3" fill="#ffd02e"/>`,18,15],
 carotte:[rond("#ff9138","#e56f12",5),7,15],courgette:[rond("#e9f2b8","#3d8a3a",6),6,14],poivron:[`<path d="M-8 2q8-8 16 0" fill="none" stroke="#e23a2a" stroke-width="3.6" stroke-linecap="round"/>`,7,14],
 poireau:[`<circle r="5" fill="#7fb84d"/><circle r="3.6" fill="#e2f0b9"/><circle r="1.8" fill="#a8d06f"/>`,6,14],chou:[`<path d="M-8 0q4-5 8 0t8 0" fill="none" stroke="#dcebad" stroke-width="3" stroke-linecap="round"/>`,9,13],
 champi:[`<path d="M-7 1A7 7 0 0 1 7 1Z" fill="#b08a68"/><rect x="-2.2" y="1" width="4.4" height="6" rx="1.5" fill="#f2e6d6"/>`,5,14],oignon:[`<circle r="5" fill="none" stroke="#d9a8cf" stroke-width="1.6"/>`,3,16],
 tomates:[`<circle r="6" fill="#f0412a"/><circle r="3.2" fill="#ff7a5c"/>`,3,14]
};
D.aubergine = [rond("#efe6c8","#5b2d6e",7),6,15]; D.choufleur = [`<path d="M-2 1h4l1 8h-6Z" fill="#cfe0a0"/><circle cx="-4.5" cy="-1" r="4.5" fill="#efe6cd"/><circle cx="4.5" cy="-1" r="4.5" fill="#efe6cd"/><circle cy="-5" r="5" fill="#fffaf0"/>`,5,14];
D.quinoa = [`<circle r="1.6" fill="#ecd9a6" stroke="#b99a58" stroke-width=".5"/>`,52,16]; D.jambon = [`<path d="M-13 2C-12-8-3-4 0-8 6-10 14-5 12 3 8 9-9 10-13 2Z" fill="#f7b5b0"/><path d="M-9 2q8-7 17-3" stroke="#fde3df" stroke-width="2" fill="none"/>`,3,11];
D.saucisse = [`<rect x="-16" y="-4" width="32" height="10" rx="5" fill="#8f4a2a"/><rect x="-16" y="-5" width="32" height="10" rx="5" fill="#c9764a"/><path d="M-8-3l3 6M0-3l3 6M8-3l3 6" stroke="#8f4a2a" stroke-width="1.6"/>`,2,9];
D.cabillaud = [poisson("#fffdf6","#d8ccb6","#dfe4e2"),1,3]; D.ricotta = [`<path d="M-9 0C-9-7 0-9 6-6 11-3 10 5 3 7-4 9-9 6-9 0Z" fill="#fffef8" stroke="#d9d5c4" stroke-width=".8"/>`,2,9];
D.avocat = [`<path d="M0-12C5-12 5-4 8 2 10 10 4 13 0 13-4 13-10 10-8 2-5-4-5-12 0-12Z" fill="#48662a"/><path d="M0-10C3.5-10 4-3 6 2 8 8 3.5 11 0 11-3.5 11-8 8-6 2-4-3-3.5-10 0-10Z" fill="#d3e08a"/><circle cy="4.5" r="3.6" fill="#8a5a34"/>`,2,10];
D.mangue = [pave("#ffb63a","#e0851a",7,7,2),8,14]; D.ananas = [`<path d="M-6 5L0-7 6 5Z" fill="#ffd94f" stroke="#e2a91e" stroke-linejoin="round"/>`,7,14];
D.sarrasin = [`<path d="M-17-17H17V17H-17Z" fill="#6f5234"/><path d="M-15-15H15V15H-15Z" fill="#a98559"/><circle cx="-6" cy="-5" r="1.5" fill="#6f5234"/><circle cx="7" cy="6" r="1.5" fill="#6f5234"/><circle cx="5" cy="-8" r="1.2" fill="#6f5234"/>`,1,2];
D.bun = [`<path d="M-17 6H17V9C17 13-17 13-17 9Z" fill="#c67f35"/><rect x="-18" y="2" width="36" height="5" rx="2.5" fill="#6b3420"/><path d="M-19 2q5 5 9 1t9 1 9-1 11-1V0H-19Z" fill="#6bb244"/><path d="M-17 0C-17-19 17-19 17 0Z" fill="#e6a04c"/><path d="M-8-8h2M0-11h2M7-7h2M-2-5h2" stroke="#fff1cf" stroke-width="2" stroke-linecap="round"/>`,1,2];
D.crepe = [`<circle r="14" cy="2" fill="#a8641f"/><circle r="14" fill="#e6a548"/><circle r="10.5" fill="#f3c26b"/>`,3,12];
D.omelette = [`<path d="M-24 8C-26-14 24-18 26 6 20 17-18 19-24 8Z" fill="#c98a1b"/><path d="M-24 5C-26-16 24-20 26 3 20 14-18 16-24 5Z" fill="#ffc93f"/><path d="M-14 1q14-8 28-2" stroke="#e09c22" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,1,2];
const FOND = {skyr:"#fdfcf7",fblanc:"#fdfcf7",cottage:"#fbf7ea",lait:"#f7f1e2",tomates:"#e0452b",coco:"#f2c25a",creme:"#f8efd9"};
const BOL = /porridge|bol |avoine|smoothie|blanc|dahl|curry|soupe|chili|cottage|muesli|coco|ragoût|mijoté/i;
const uri = (h,v) => "data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v}">${h}</svg>`);
const memo = {};
window.dessin = r => memo[r.id] ??= (() => {
  const R = hasard(r.id), bol = BOL.test(r.n) && !/Pancake|Galette d/.test(r.n), smooth = /Smoothie/.test(r.n);
  let ks = Object.keys(r.i).filter(k => D[k] && !(FOND[k] && k !== "tomates"));
  if (/Pancake|Galette d/.test(r.n)) ks = ["crepe",...ks.filter(k => k !== "avoine" && k !== "oeuf" && k !== "emmental")];
  if (/^Omelette|^Tortilla|^Frittata/.test(r.n)) ks = ks.map(k => k === "oeuf" ? "omelette" : k).filter(k => k !== "emmental");
  const w = k => k === "crepe" || k === "omelette" ? 999 : poids(k), poids = k => { const x = ING[k]; return (x.u === "pc" ? x.g*r.i[k] : r.i[k])*({riz:3,semoule:3,boulgour:3,quinoa:3,pates:2.4,nouilles:2.4,avoine:2.2,lentilles:2.4,corail:2.4}[k]||1); };
  const base = Object.keys(FOND).find(k => r.i[k]);
  let sol = smooth ? (r.i.rouge ? "#e58aa6" : "#ecd3a0") : base && (bol || base === "tomates") ? FOND[base] : bol ? "#f3dfae" : "#e3ebe4";
  if (r.i.corail && bol) sol = "#f0973f";
  if (base === "tomates") ks = ks.filter(k => k !== "tomates");
  const lit = ks.filter(k => ["riz","semoule","boulgour","quinoa","pates","nouilles","avoine","lentilles","corail","gnocchi"].includes(k)).sort((a,b) => w(b)-w(a));
  const haut = ks.filter(k => !lit.includes(k) && k !== "oignon").sort((a,b) => w(b)-w(a)).slice(0,4);
  const fini = ["emmental","parmesan","citron","miel","choco"], ordre = haut.sort((a,b) => fini.includes(a)-fini.includes(b));
  let h = "";
  const seme = (k,cx,cy,et,mult = 1) => { const [d,n] = D[k], N = Math.max(1,Math.round(n*mult)); for (let i = 0; i < N; i++) { const a = i*2.39996+R(), q = N === 1 ? 0 : et*Math.sqrt((i+.4)/N); h += g(cx+q*Math.cos(a),cy+q*Math.sin(a),["oeuf","pain","tortilla","bun","sarrasin","avocat","jambon","champi","brocoli"].includes(k) ? R()*50-25 : ["saumon","colin","maquereau","cuisse","omelette"].includes(k) ? -28 : R()*360,d); } };
  if (smooth) { const t = haut.slice(0,2); t.forEach((k,i) => seme(k,50+(i ? 9 : -9),50+(i ? 7 : -5),9,.6)); }
  else {
    if (lit[0]) seme(lit[0],50,50,31,lit[0] === "pates" || lit[0] === "nouilles" || lit[0] === "gnocchi" ? 1.7 : 2.6);
    if (lit[1]) seme(lit[1],62,60,15,.8);
    const n = ordre.length, deb = -2.5; ordre.forEach((k,i) => { const a = deb+i*6.2832/Math.max(n,1), q = n === 1 ? 0 : 17; seme(k,50+q*Math.cos(a),50+q*Math.sin(a),n === 1 ? 20 : D[k][2]*(n > 2 ? .82 : 1),n === 1 ? 1.3 : 1); });
  }
  const bord = bol ? ["#2f6fb0","#255a90","#4a8bcb"] : ["#fff","#d9e0da","#f1f4f0"];
  return uri(`<defs><clipPath id="c"><circle cx="50" cy="50" r="38"/></clipPath></defs><circle cx="52" cy="54" r="46" fill="#000" opacity=".16"/><circle cx="50" cy="50" r="47" fill="${bord[1]}"/><circle cx="50" cy="49" r="46" fill="${bord[0]}"/><circle cx="50" cy="50" r="40" fill="${bord[2]}"/><circle cx="50" cy="50" r="38" fill="${sol}"/><g clip-path="url(#c)">${h}</g><path d="M14 32A40 40 0 0 1 34 13" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".55"/>`,"0 0 100 102");
})();
window.vignette = k => memo["i-"+k] ??= (() => {
  const R = hasard(k), F = {lait:"#dfeaf5",skyr:"#eef3f7",fblanc:"#eef3f7",cottage:"#f4efdc",creme:"#f8edd2",coco:"#f1ebe0",huile:"#d9b92a"};
  if (F[k]) return uri(k === "huile" || k === "lait" || k === "creme" || k === "coco" ? `<path d="M16 4h8v7c5 3 6 6 6 10v13a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3V21c0-4 1-7 6-10Z" fill="${F[k]}" stroke="#8fa39a" stroke-width="1.5"/><rect x="15" y="2" width="10" height="5" rx="1.5" fill="#e9502f"/><rect x="10" y="22" width="20" height="8" fill="#fff" opacity=".75"/>` : `<path d="M8 12h24l-3 24H11Z" fill="${F[k]}" stroke="#8fa39a" stroke-width="1.5"/><rect x="6" y="8" width="28" height="5" rx="2" fill="#e9502f"/>`,"0 0 40 40");
  const [d,n,e] = D[k] || [`<circle r="6" fill="${ING[k].c}"/>`,1,0]; if (n <= 3 && e < 17) return uri(g(20,20,-20,d,k === "tomates" || k === "oignon" ? 2 : e <= 3 ? .8 : 1.15),"0 0 40 40");
  let h = ""; const N = Math.min(n,n > 20 ? 22 : 5), s = n > 20 ? 1.2 : 1; for (let i = 0; i < N; i++) { const a = i*2.39996, q = 12*Math.sqrt((i+.3)/N); h += g(20+q*Math.cos(a),20+q*Math.sin(a),R()*360,d,s); } return uri(h,"0 0 40 40");
})();
}
