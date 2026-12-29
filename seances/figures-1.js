// Dessins animés des gestes. Chaque exercice est une fonction de u : 0 = départ, 1 = arrivée. Repère 104 × 92, sol à y = 74.
// Un bras ou une jambe se donne par sa main ou son pied (coude et genou calculés, 1 ou -1 = sens de pliure) ou, pour les curls, par deux angles.
// Vert foncé et beige : le corps. Orange : le muscle principal, orange clair : ceux qui aident.
const {FIGURE,FIGDESSIN,TEMPO,MAINS} = (() => {
  const lp = (a,b,u) => Array.isArray(a) ? a.map((x,i) => x+(b[i]-x)*u) : a+(b-a)*u, f1 = x => x.toFixed(1), rad = Math.PI/180;
  const nor = v => { const n = Math.hypot(...v) || 1; return [v[0]/n,v[1]/n]; }, add = (p,v,k = 1) => [p[0]+v[0]*k,p[1]+v[1]*k], sub = (a,b) => [a[0]-b[0],a[1]-b[1]], droite = v => [-v[1],v[0]];
  const plie = (a,b,l,s) => { const v = sub(b,a), d = Math.min(Math.hypot(...v) || 1,2*l-.02), n = nor(v), h = Math.sqrt(l*l-d*d/4)*s; return [a[0]+v[0]/2-n[1]*h,a[1]+v[1]/2+n[0]*h]; };
  const membre = (a,b,ra,rb,c) => { const n = droite(nor(sub(b,a))), P = [add(a,n,ra),add(b,n,rb),add(b,n,-rb),add(a,n,-ra)]; return `<path d="M${P.map(p => p.map(f1).join(" ")).join("L")}Z" fill="${c}"/><circle cx="${f1(a[0])}" cy="${f1(a[1])}" r="${ra}" fill="${c}"/><circle cx="${f1(b[0])}" cy="${f1(b[1])}" r="${rb}" fill="${c}"/>`; };
  const ov = (p,v,rx,ry,c,o) => `<ellipse rx="${rx}" ry="${ry}" fill="${c}" opacity="${o.toFixed(2)}" transform="translate(${f1(p[0])} ${f1(p[1])}) rotate(${f1(Math.atan2(v[1],v[0])/rad)})"/>`;
  // Décor et objets
  const mur = x => `<rect x="${x}" y="-12" width="${110-x}" height="86.500" fill="#cbe3c4"/><path d="M${x} -12V74" stroke="#a5cb9e" stroke-width="1.500"/>`;
  const table = (x,y,w = 26) => `<path d="M${x+4} ${y+3}V74M${x+w-4} ${y+3}V74" stroke="#9c6731" stroke-width="3.200"/><rect x="${x}" y="${y}" width="${w}" height="4.500" rx="2" fill="#cd9453"/><rect x="${x}" y="${y}" width="${w}" height="1.600" rx=".8" fill="#e3b57e"/>`;
  const chaise = (x,y = 58,s = 1) => `<path d="M${x-9*s} 73V${y-27}M${x+9*s} 73V${y}" stroke="#9c6731" stroke-width="3" stroke-linecap="round"/><path d="M${x-9*s} ${y-25}V${y-13}" stroke="#cd9453" stroke-width="4.500" stroke-linecap="round"/><rect x="${x-11}" y="${y-2}" width="22" height="4.500" rx="2" fill="#cd9453"/>`;
  const sac = ([x,y],a = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${a})"><path d="M-3 2Q0-4.500 3 2" fill="none" stroke="#a87800" stroke-width="1.800"/><rect x="-7.500" y="1" width="15" height="17" rx="5" fill="#ffc93c"/><path d="M-7.500 8h15" stroke="#e0a820" stroke-width="1.200"/><rect x="-4.800" y="9.500" width="9.600" height="6.500" rx="2" fill="#e9b42c"/></g>`;
  const bout = ([x,y],a = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})"><rect x="-2.800" y="-6.500" width="5.600" height="14" rx="2.200" fill="#7cc3ea"/><rect x="-2.800" y="-1" width="5.600" height="4" fill="#fff" opacity=".7"/><rect x="-1.500" y="-9.500" width="3" height="3.600" rx="1" fill="#2f7fb0"/></g>`;
  const serv = (x,y) => `<ellipse cx="${x}" cy="${y}" rx="6.500" ry="3.600" fill="#fff" stroke="#9fc99a" stroke-width="1.200"/><path d="M${x-3} ${y}a3 1.600 0 1 0 6 0" fill="none" stroke="#9fc99a"/>`;
  const PEAU = ["#ebb693","#cf9876"], SHIRT = ["#1f7a43","#17603a"], SHORT = ["#1c3326","#14261c"], CIB = "#ff5a2b", AIDE = "#ffab84";
  const LB = 12.8, LJ = 17.2;
  const brasDe = (s,b) => { if (b.p) return b.p; if (b.a) { const d = x => [Math.sin(x*rad),Math.cos(x*rad)], e = add(s,d(b.a[0]),LB); return [e,add(e,d(b.a[1]),LB)]; } const m = [b[0],b[1]], e = plie(s,m,LB,b[2] ?? 1); return [e,m]; };
  const bras = (s,[e,m],c,z) => membre(s,e,3.3,2.7,PEAU[c])+membre(e,m,2.7,1.9,PEAU[c])+`<circle cx="${f1(m[0])}" cy="${f1(m[1])}" r="2.700" fill="${PEAU[c]}"/>`+membre(s,lp(s,e,.42),4,3.6,SHIRT[c])+(z || "");
  const jambe = (h,j,c,z) => { const p = [j[0],j[1]], g = plie(h,p,LJ,j[2] ?? 1), v = j[3] || [5.5,0], bout = add(p,v), dessous = nor(droite(v)), sol = dessous[1] < 0 ? [-dessous[0],-dessous[1]] : dessous;
    return [membre(g,p,3.5,2.4,PEAU[c])+membre(h,g,5,3.8,PEAU[c])+membre(h,lp(h,g,.72),5.4,4.5,SHORT[c])+membre(add(p,nor(v),-1),bout,2.8,2,c ? "#dfe5df" : "#fff")+`<path d="M${add(add(p,nor(v),-2.5),sol,2.4).map(f1).join(" ")}L${add(add(bout,nor(v),1),sol,2.2).map(f1).join(" ")}" stroke="#ff8a5c" stroke-width="1.400" stroke-linecap="round"/>`+(z ? z(g,p) : ""),g]; };
  const tete = (p,a) => `<g transform="translate(${f1(p[0])} ${f1(p[1])}) rotate(${f1(a)})"><circle r="6.300" fill="#ebb693"/><circle cx="6.200" cy="1" r="1.300" fill="#ebb693"/><path d="M4.600 -4.600Q1 -3.200 -.500 -.200L-1 3.500Q-3.500 5.500 -5 4Q-7.800 0 -5.200 -4.200 -2 -8 2.500 -6.800 4.800 -6.200 4.600 -4.600Z" fill="#3a2418"/><circle cx="-.600" cy="1" r="1.500" fill="#dba380"/><circle cx="3.600" cy="-.300" r=".9" fill="#2a1a12"/><path d="M3 3.300q1.300.500 2.200-.100" stroke="#a8664a" stroke-width=".8" fill="none" stroke-linecap="round"/></g>`;

  function profil(P,M,eff) {
    const {s,h} = P, haut = nor(sub(s,h)), av = droite(haut), t = nor(P.t || haut), dec = P.dec || [2.6,-.4];
    const op = m => M[0] === m ? .45+.55*eff : .35+.35*eff, col = m => M[0] === m ? CIB : AIDE, si = (m,x) => M.includes(m) ? x() : "";
    const A = P.b.map(b => brasDe(s,b)), loin = A[1] || (P.solo ? null : A[0].map(x => add(x,dec)));
    const surBras = ([e,m]) => { const v = sub(e,s), n = nor(v), mil = lp(s,m,.5), c = droite(n), cote = (mil[0]-e[0])*c[0]+(mil[1]-e[1])*c[1] >= 0 ? 1 : -1; let o = "";
      o += si("biceps",() => ov(add(lp(s,e,.62),c,cote*1.3),v,4.6,2.1+.5*eff,col("biceps"),op("biceps"))); o += si("triceps",() => ov(add(lp(s,e,.6),c,-cote*1.3),v,4.8,2.1+.4*eff,col("triceps"),op("triceps"))); return o+si("epaules",() => ov(s,v,4.2,3.6,col("epaules"),op("epaules"))); };
    const surJambe = (g,p) => { const v = sub(g,h), c = droite(nor(v)), mil = lp(h,p,.5), k = (mil[0]-g[0])*c[0]+(mil[1]-g[1])*c[1] >= 0 ? 1 : -1, w = sub(p,g), cw = droite(nor(w));
      return si("quadris",() => ov(add(lp(h,g,.52),c,-k*2),v,7,2.3+.5*eff,col("quadris"),op("quadris")))+si("ischios",() => ov(add(lp(h,g,.55),c,k*2.2),v,6.500,2,col("ischios"),op("ischios")))+si("mollets",() => ov(add(lp(g,p,.36),cw,k*1.2),w,5,2.2+.4*eff,col("mollets"),op("mollets"))); };
    const j2 = P.j[1] ? jambe(h,P.j[1],1)[0] : jambe(add(h,dec,.5),[P.j[0][0]+dec[0],P.j[0][1]+dec[1],P.j[0][2],P.j[0][3]],1)[0], j1 = jambe(h,P.j[0],0,surJambe)[0], q = x => lp(s,h,x), tt = add(s,t,11.5);
    return (P.av || "")+j2+(loin ? bras(add(s,dec,.6),loin,1) : "")+(P.mi || "")+membre(add(s,haut,1),tt,2.7,2.6,"#dba380")+membre(h,s,5.6,6.4,SHIRT[0])
      +si("pecs",() => ov(add(q(.24),av,3.4),haut,5.6,2.6+.4*eff,col("pecs"),op("pecs")))+si("dos",() => ov(add(q(.36),av,-3.4),haut,8,2.6+.4*eff,col("dos"),op("dos")))+si("abdos",() => ov(add(q(.66),av,3),haut,7,2.4,col("abdos"),op("abdos")))
      +j1+si("fessiers",() => ov(add(h,av,-2.6),haut,4.6,3.2+.4*eff,col("fessiers"),op("fessiers")))+tete(tt,Math.atan2(t[0],-t[1])/rad)+bras(s,A[0],0,surBras(A[0]))+(P.ap || "");
  }
  // Vue de face : deux gestes aux épaules
  function face(P,M,eff) {
    const {y,h} = P, cx = 50, G = [-1,1].map(k => { const s = [cx+k*8,y], b = P.bras(k); return [s,...brasDe(s,b)]; }), op = .45+.55*eff;
    const J = [-1,1].map(k => P.assis ? membre([cx+k*5,h],[cx+k*7,h+5],5.200,5,SHORT[0])+membre([cx+k*7,h+5],[cx+k*7,71],3.600,2.500,PEAU[0])+`<ellipse cx="${cx+k*7.500}" cy="72.500" rx="3.800" ry="2.400" fill="#fff"/>` : membre([cx+k*4.500,h],[cx+k*6,55],5,3.900,PEAU[0])+membre([cx+k*6,55],[cx+k*6.500,71],3.600,2.400,PEAU[0])+membre([cx+k*4.300,h],[cx+k*5.500,51],5.400,4.600,SHORT[0])+`<ellipse cx="${cx+k*7.500}" cy="72.500" rx="3.800" ry="2.400" fill="#fff"/>`).join("");
    return (P.av || "")+J+`<path d="M${cx-9} ${y-4}Q${cx} ${y-7} ${cx+9} ${y-4}L${cx+7.500} ${h+1}Q${cx} ${h+4} ${cx-7.500} ${h+1}Z" fill="${SHIRT[0]}"/>`+membre([cx,y-4],[cx,y-9],2.800,2.800,"#dba380")
      +`<circle cx="${cx}" cy="${y-14}" r="6.300" fill="#ebb693"/><path d="M${cx-6.300} ${y-13.500}Q${cx-7} ${y-21.500} ${cx} ${y-21.300} ${cx+7} ${y-21.500} ${cx+6.300} ${y-13.500} ${cx+4} ${y-18} ${cx} ${y-17.500} ${cx-4} ${y-18} ${cx-6.300} ${y-13.500}Z" fill="#3a2418"/><circle cx="${cx-2.300}" cy="${y-13.500}" r=".9" fill="#2a1a12"/><circle cx="${cx+2.300}" cy="${y-13.500}" r=".9" fill="#2a1a12"/><path d="M${cx-1.500} ${y-10.500}q1.500 1 3 0" stroke="#a8664a" stroke-width=".8" fill="none" stroke-linecap="round"/>`
      +G.map(([s,e,m]) => bras(s,[e,m],0,ov(s,sub(e,s),4.600,4,CIB,op)+(M.includes("triceps") ? ov(lp(s,e,.65),sub(e,s),4,2,AIDE,.4+.4*eff) : ""))+bout(m,P.rot || 0)).join("");
  }

  // Pompes : pieds fixes, corps rigide, mains à la hauteur y.
  const pompe = (y,av,k = 1,sacDos) => { const F = [11,70.500], pos = d => { const yy = y-d; return [F[0]+Math.sqrt(Math.max(0,56*56-(yy-F[1])**2)),yy]; }, H = pos(24.500)[0]+1.5;
    return u => { const s = pos(24.500-16.500*u), v = sub(s,F); return {s,h:add(F,v,.6),b:[[H,y-1.500,k]],j:[[...F,-1,[1,4]]],t:[v[0],v[1]-8],av:av ? av(H) : "",ap:sacDos ? sac(add(add(s,nor(v),-3),droite(nor(v)),-6),Math.atan2(v[1],v[0])/rad+90) : ""}; }; };
  const surMur = u => { const s = lp([57,18.500],[69.500,23],u), F = [44,72]; return {s,h:add(F,sub(s,F),.6),b:[[80,26,1]],j:[[...F,-1]],av:mur(82)}; };
  const tb = H => mur(98)+table(H-4,44,98-H+4), ch = H => mur(98)+chaise(H+5,57,-1);
  const debout = o => ({s:[50,16],h:[50,38.500],j:[[49,72,-1]],...o}), assis = o => ({s:[42,33],h:[41,55],j:[[60,72,-1]],av:chaise(40,61),...o});
  const curl = (obj,seul) => u => { const a = lp(8,128,u), P = debout({b:[{a:[4,a]}],solo:0}), m = brasDe(P.s,P.b[0])[1]; if (seul) P.b[1] = {a:[-4,4]}; P.ap = obj(m,a); return P; };
  const dosSol = (h,j,o) => ({s:[28,69],h,j,b:[[52,72,1]],t:[-1,-.04],...o}), statique = f => () => f;
  const G = {
    pmur:surMur,smur:surMur,ptable:pompe(44,tb),ltable:pompe(44,tb),stable:pompe(44,tb),ttable:u => { const P = pompe(44,H => mur(98)+table(H-1,44,98-H+1),-1)(u*.95); return P; },
    pcanap:pompe(57,ch),lchaise:pompe(57,ch),psol:pompe(73),ppause:pompe(73),lsol:pompe(73),ssol:pompe(73),psac:pompe(73,0,1,1),
    rsac:u => { const m = lp([57,57],[49,42],u); return {s:[58,33],h:[38,42],j:[[41,72,-1]],b:[[...m,1],[78,43.500,1]],t:[1,-.35],av:table(70,45),ap:sac(m)}; },
    rassis:u => { const m = lp([64,57],[50,46],u); return assis({s:[56,37],b:[[...m,1]],t:[.8,-1],ap:sac(m)}); },
    nageur:u => ({s:lp([70,67],[70,64.500],u),h:[48,69],j:[[14,71,-1,[-5,1]]],b:[{p:[lp([82,65.500],[60,60.500],u),lp([94.500,67],[72,65],u)]}],t:[1,-.12]}),
    csac:curl(m => sac(m)),marteau:curl((m,a) => bout(m,a > 0 ? 90-a : 90)),marteausac:curl(m => sac(m),1),
    cconc:u => { const P = assis({s:[46,35],h:[40,55],b:[{a:[38,lp(20,140,u)]},[62,53,-1]],t:[.35,-1]}); P.ap = sac(brasDe(P.s,P.b[0])[1]); return P; },
    ciso:u => { const P = debout({b:[{a:[6,92]}]}), m = brasDe(P.s,P.b[0])[1]; P.b[1] = [m[0]-2,m[1]-3,-1]; const p = 3+3*u; P.ap = `<path d="M${m[0]+3} ${m[1]+9+p}v${-p-2}m-2.500 2.500 2.500-2.500 2.500 2.500M${m[0]+3} ${m[1]-12-p}v${p+2}m-2.500-2.500 2.500 2.500 2.500-2.500" stroke="#ff5a2b" stroke-width="1.800" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; return P; },
    tsac:u => { const P = assis({b:[{a:[172,lp(186,312,u)]}]}); const m = brasDe(P.s,P.b[0])[1]; P.ap = sac(add(m,[0,-2])); return P; },
    tbout:u => { const P = assis({b:[{a:[172,lp(186,312,u)]}]}), [e,m] = brasDe(P.s,P.b[0]); P.b[1] = [e[0]+2,e[1]+3,1]; P.ap = bout(m,lp(90,20,u)); return P; },
    dsac:u => { const m = lp([54,27],[46,8.500],u); return assis({b:[[...m,1]],ap:sac([m[0]+1,m[1]-17])}); },
    dbout:u => ({face:1,assis:1,y:35,h:57,av:chaise(50,63).replace(/<path.*?\/>/g,"")+`<path d="M41 73V63M59 73V63" stroke="#9c6731" stroke-width="3"/>`,bras:k => [50+k*lp(17,11,u),lp(29,10.500,u),k]}),
    lbout:u => ({face:1,y:17,h:40,bras:k => ({a:[k*lp(6,84,u),k*lp(2,96,u)]})}),
    planche:() => ({s:[68,59],h:[45,62.500],j:[[12,70,-1,[1,4]]],b:[[80,72,1]],t:[1,-.2]}),ptab:() => pompe(44,tb)(0),
    epaul:u => { const P = pompe(73)(0), f = P.b[0]; return {...P,b:[lp([...f],[P.s[0]-1,P.s[1]+4.500,1],Math.min(1,u*1.2)),[f[0]+2.600,f[1]-.4,1]]}; },
    quad:u => ({s:[30,47],h:[34,68.500],j:[[68,lp(68,69.500,u),-1,lp([2.500,-5],[-1.500,-5.500],u)],[62,70.500,-1,[4,-4]]],b:[[19,72,1]],av:"",mi:serv(51,73.500)}),
    jambe:u => dosSol([51,69],[[...lp([85,70.500],[80,51],u),-1,[-.5,-5.500]],[68,72,-1]]),
    talon:u => dosSol([51,69],[[...lp([85,70.500],[66,72],u),-1,lp([.5,-5.500],[5.500,-.5],u)],[85.500,71,-1,[.5,-5.500]]]),
    pont:u => dosSol(lp([51,69],[49.500,56],u),[[67,72,-1]]),
    mini:u => ({s:lp([50,16],[50,25],u),h:lp([50,38.500],[40.500,45.500],u),j:[[49,72,-1]],b:[[71,42.500,-1]],t:lp([0,-1],[.3,-1],u),av:table(67,44,30)}),
    pointes:u => debout({s:[50,16-u*4.500],h:[50,38.500-u*4.500],j:[[49,72-u*4.500,-1,lp([5.500,0],[4.500,4],u)]],b:[[66,34,-1]],av:chaise(76,58)})
  };
  // Secondes : aller, pause, retour, pause. Puis les consignes de l'aller et du retour.
  const B = ["Descends, inspire","Repousse, souffle"], C = ["Monte, souffle","Redescends doucement, inspire"], D = ["Plie les coudes, inspire","Retends les bras, souffle"], TENIR = ["Tiens et respire","Tiens et respire"];
  const F = {pousse:[2,.3,1,.4,...B],large:[3,.3,1,.4,...B],serre:[2,.3,1,.4,...B],tirage:[1,1,2,.3,"Tire, souffle","Redescends doucement, inspire"],curl:[1,.4,3,.3,...C],marteau:[1,.4,4,.3,...C],triceps:[2,.3,1,.4,...D],epaule:[1,.4,2,.3,"Pousse, souffle","Redescends, inspire"],lat:[1,.4,3,.3,"Écarte les bras, souffle","Redescends doucement, inspire"],gainage:[1.5,.2,1.5,.2,...TENIR]};
  const T = {ppause:[3,2,.7,.5,...B],nageur:[1.2,2,1.2,.4,"Tire les coudes, souffle","Tends les bras, inspire"],ciso:[1.5,.2,1.5,.2,"Pousse fort et respire","Pousse fort et respire"],epaul:[.8,.5,.8,.5,"Touche l'épaule","Repose la main"],quad:[1,5,1,.8,"Écrase la serviette","Relâche"],jambe:[1.5,2,2,.4,"Monte la jambe tendue","Redescends lentement"],talon:[2,.4,2,.4,"Ramène le talon","Retends la jambe"],pont:[1.500,2,2,.4,"Monte le bassin, souffle","Redescends, inspire"],mini:[2,.3,1.500,.4,"Descends un peu, inspire","Remonte, souffle"],pointes:[1,1,3,.3,"Monte sur les pointes","Redescends lentement"]};
  const TEMPO = id => T[id] || F[EXO[id].g];
  const FIGDESSIN = (id,u) => { const P = G[id](u), e = EXO[id], g = e.g; return `<path d="M-60 74H170V130H-60Z" fill="#a9e2a6"/><ellipse cx="50" cy="75.500" rx="44" ry="1.800" fill="#7fc97f" opacity=".6"/>`+(P.face ? face : profil)(P,e.m,g === "gainage" || id === "ciso" ? .6+.4*u : u); };
  // Vue de dessus : l'écart des mains, qui ne se voit pas de profil.
  const MAINS = id => { const d = {pousse:[17,"un peu plus larges que les épaules"],large:[25,"nettement plus larges que les épaules"],serre:[11,"à largeur d'épaules"]}[EXO[id].g]; if (!d) return ""; const w = d[0], main = x => `<ellipse cx="${x}" cy="15" rx="3.200" ry="4.200" fill="#ff5a2b"/>`;
    const co = k => { const s = [50+k*10.500,29], m = [50+k*w,15], e = [50+k*(w === 11 ? 13.500 : w+4),w === 11 ? 41 : 32]; return membre(s,e,3.200,2.700,PEAU[0])+membre(e,m,2.700,2,PEAU[0]); };
    return `<svg viewBox="12 4 76 50" aria-hidden="true">${co(-1)}${co(1)}<path d="M39 26Q50 22 61 26L58 60H42Z" fill="${SHIRT[0]}"/><circle cx="50" cy="19" r="6.500" fill="#3a2418"/>${main(50-w)}${main(50+w)}<path d="M39.500 7V11M60.500 7V11M39.500 9H60.500" stroke="#1c3326" stroke-width="1.200"/></svg><p>Vue de dessus : mains <b>${d[1]}</b>. Le trait montre la largeur des épaules.</p>`; };
  const FIGURE = (id,u = 1,anime) => `<svg class="fig" viewBox="-2 -12 104 92" aria-hidden="true"${anime ? ` data-fig="${id}"` : ""}>${FIGDESSIN(id,u)}</svg>`;
  return {FIGURE,FIGDESSIN,TEMPO,MAINS};
})();
