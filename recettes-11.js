// Ingrédients : n nom, p prix (€ par kg, litre ou pièce), pr protéines et k calories (pour 100 g ou par pièce), c couleur, f rayon,
// w conditionnement en magasin, long = se garde plusieurs semaines, est = prix estimé par Claude.
// Les autres prix ont été relevés en ligne (carrefour.fr et panierprix.fr, octobre à décembre 2026).
const ING = {
  avoine:{"n":"flocons d'avoine","p":1.7,"pr":13.5,"k":370,"u":"g","c":"#d9b77c","f":"Céréales et féculents","long":1,"w":[500,"sachet"],"b":"Carrefour Original"},
  pain:{"n":"pain complet","p":2.52727,"pr":9.5,"k":245,"u":"g","c":"#a8703c","f":"Céréales et féculents","w":[550,"paquet"],"b":"pain de mie complet Carrefour"},
  riz:{"n":"riz complet","p":2.98,"pr":7.5,"k":355,"u":"g","c":"#e9d9b4","f":"Céréales et féculents","long":1,"w":[500,"boîte"],"b":"Carrefour"},
  pates:{"n":"pâtes complètes","p":2.58,"pr":13.0,"k":350,"u":"g","c":"#d6a24e","f":"Céréales et féculents","long":1,"w":[500,"boîte"],"b":"penne Barilla"},
  semoule:{"n":"semoule","p":1.29,"pr":12.0,"k":355,"u":"g","c":"#e6c069","f":"Céréales et féculents","long":1,"w":[1000,"boîte"],"b":"couscous Simpl"},
  boulgour:{"n":"boulgour","p":4.77778,"pr":12.0,"k":345,"u":"g","c":"#c99a55","f":"Céréales et féculents","long":1,"w":[450,"boîte"],"b":"Tipiak"},
  nouilles:{"n":"nouilles de blé","p":4.36,"pr":12.0,"k":350,"u":"g","c":"#ecd08a","f":"Céréales et féculents","long":1,"w":[250,"paquet"],"b":"aux œufs, Carrefour Sensation"},
  gnocchi:{"n":"gnocchis","p":2.9,"pr":4.5,"k":165,"u":"g","c":"#f0dca0","f":"Céréales et féculents","w":[500,"paquet"],"b":"à poêler, Carrefour Extra"},
  tortilla:{"n":"tortillas de blé complet","p":7.5,"pr":8.5,"k":310,"u":"g","c":"#e6cd9a","f":"Céréales et féculents","w":[372,"paquet"],"b":"6 wraps, Carrefour Sensation"},
  pdt:{"n":"pommes de terre","p":0.99,"pr":2.0,"k":78,"u":"g","c":"#efcf6b","f":"Céréales et féculents","w":[1000,"filet"],"b":"Simpl"},
  patate:{"n":"patate douce","p":3.79,"pr":1.6,"k":86,"u":"g","c":"#e8793a","f":"Céréales et féculents","w":[1000,"filet"],"b":"Carrefour"},
  lait:{"n":"lait demi-écrémé","p":1.1,"pr":3.3,"k":46,"u":"ml","c":"#f4f1e8","f":"Œufs et produits laitiers","w":[1000,"brique"],"b":"Simpl"},
  skyr:{"n":"skyr nature","p":3.23529,"pr":10.0,"k":60,"u":"g","c":"#fbfaf5","f":"Œufs et produits laitiers","w":[850,"pot"],"b":"Carrefour Sensation"},
  fblanc:{"n":"fromage blanc","p":1.85,"pr":7.5,"k":75,"u":"g","c":"#f7f5ee","f":"Œufs et produits laitiers","w":[1000,"pot"],"b":"0 %, Carrefour"},
  cottage:{"n":"cottage cheese","p":11.05556,"pr":11.5,"k":95,"u":"g","c":"#f3eedd","f":"Œufs et produits laitiers","w":[180,"pot"],"b":"Président"},
  emmental:{"n":"emmental râpé","p":7.25,"pr":28.0,"k":370,"u":"g","c":"#f3d264","f":"Œufs et produits laitiers","w":[200,"sachet"],"b":"Simpl"},
  mozza:{"n":"mozzarella","p":6.72,"pr":18.0,"k":250,"u":"g","c":"#fbf8ee","f":"Œufs et produits laitiers","w":[125,"boule"],"b":"Simpl"},
  parmesan:{"n":"parmesan râpé","p":22.9,"pr":33.0,"k":400,"u":"g","c":"#efd98f","f":"Œufs et produits laitiers","w":[100,"sachet"],"b":"Carrefour Extra"},
  feta:{"n":"feta","p":11.45,"pr":15.0,"k":270,"u":"g","c":"#f6f3ea","f":"Œufs et produits laitiers","w":[200,"barquette"],"b":"Carrefour Extra"},
  creme:{"n":"crème légère","p":3.45,"pr":2.7,"k":165,"u":"ml","c":"#fbf5e6","f":"Œufs et produits laitiers","w":[200,"pot"],"b":"crème fraîche 15 %, Carrefour"},
  oeuf:{"n":"œuf","p":0.195,"pr":6.5,"k":77,"u":"pc","c":"#ffc531","f":"Œufs et produits laitiers","pl":"œufs","g":55,"w":[10,"boîte"],"b":"Simpl"},
  poulet:{"n":"filet de poulet","p":14.86842,"pr":23.0,"k":110,"u":"g","c":"#dfa469","f":"Viandes","w":[380,"barquette"],"b":"Carrefour"},
  cuisse:{"n":"cuisses de poulet (avec os)","p":5.09,"pr":12.5,"k":130,"u":"g","c":"#c98345","f":"Viandes","w":[1000,"barquette"],"b":"hauts de cuisse, Petit Prix"},
  dinde:{"n":"escalope de dinde","p":13.94444,"pr":24.0,"k":110,"u":"g","c":"#d99a6c","f":"Viandes","w":[360,"barquette"],"b":"Petit Prix"},
  boeuf:{"n":"bœuf haché 5 %","p":18.82857,"pr":21.0,"k":125,"u":"g","c":"#8a4430","f":"Viandes","w":[350,"barquette"],"b":"Carrefour Le Marché"},
  porc:{"n":"filet mignon de porc","p":22.57778,"pr":21.5,"k":120,"u":"g","c":"#dba08c","f":"Viandes","w":[450,"barquette"],"b":"Filière Qualité Carrefour"},
  saumon:{"n":"pavé de saumon","p":22.68182,"pr":20.0,"k":205,"u":"g","c":"#f58d6b","f":"Poissons","w":[220,"barquette"],"b":"2 pavés, Simpl"},
  colin:{"n":"filet de colin surgelé","p":7.35789,"pr":17.0,"k":75,"u":"g","c":"#eee5d6","f":"Poissons","long":1,"w":[950,"sachet"],"b":"Simpl"},
  crevettes:{"n":"crevettes cuites surgelées","p":9.9,"pr":19.0,"k":85,"u":"g","c":"#ff9d80","f":"Poissons","long":1,"w":[500,"sachet"],"b":"Simpl"},
  thon:{"n":"thon au naturel égoutté","p":8.07692,"pr":26.0,"k":115,"u":"g","c":"#c99a80","f":"Poissons","long":1,"w":[130,"boîte"],"b":"Simpl"},
  sardine:{"n":"sardines en boîte égouttées","p":15.68421,"pr":24.0,"k":200,"u":"g","c":"#8c9aa6","f":"Poissons","long":1,"w":[95,"boîte"],"b":"huile d'olive, Carrefour"},
  maquereau:{"n":"maquereau en boîte égoutté","p":19.28571,"pr":20.0,"k":200,"u":"g","c":"#a9a08f","f":"Poissons","long":1,"w":[98,"boîte"],"b":"au naturel, Carrefour Extra"},
  tofu:{"n":"tofu nature","p":9.96,"pr":14.0,"k":140,"u":"g","c":"#ecdcb5","f":"Légumes secs et tofu","w":[250,"paquet"],"b":"Céréal Bio"},
  lentilles:{"n":"lentilles vertes sèches","p":3.3,"pr":24.0,"k":340,"u":"g","c":"#6f6a35","f":"Légumes secs et tofu","long":1,"w":[500,"paquet"],"b":"Carrefour"},
  corail:{"n":"lentilles corail sèches","p":3.5,"pr":24.0,"k":350,"u":"g","c":"#ee8b3c","f":"Légumes secs et tofu","long":1,"w":[500,"paquet"],"b":"Carrefour"},
  pois:{"n":"pois chiches en boîte égouttés","p":3.35849,"pr":7.5,"k":130,"u":"g","c":"#dcb066","f":"Légumes secs et tofu","long":1,"w":[265,"boîte"],"b":"Carrefour"},
  rouges:{"n":"haricots rouges en boîte égouttés","p":3.4,"pr":8.0,"k":110,"u":"g","c":"#7d2231","f":"Légumes secs et tofu","long":1,"w":[250,"boîte"],"b":"Carrefour"},
  hblancs:{"n":"haricots blancs en boîte égouttés","p":3.73585,"pr":7.0,"k":105,"u":"g","c":"#efe6cf","f":"Légumes secs et tofu","long":1,"w":[265,"boîte"],"b":"Carrefour"},
  brocoli:{"n":"brocoli surgelé","p":2.65185,"pr":2.8,"k":32,"u":"g","c":"#3f8a3a","f":"Légumes","long":1,"w":[675,"sachet"],"b":"Carrefour Extra"},
  epinards:{"n":"épinards hachés surgelés","p":1.39,"pr":2.8,"k":25,"u":"g","c":"#2f7038","f":"Légumes","long":1,"w":[1000,"sachet"],"b":"hachés, Carrefour"},
  hverts:{"n":"haricots verts surgelés","p":1.35,"pr":1.9,"k":30,"u":"g","c":"#5d8f3a","f":"Légumes","long":1,"w":[1000,"sachet"],"b":"Simpl"},
  ppois:{"n":"petits pois surgelés","p":1.59,"pr":5.5,"k":78,"u":"g","c":"#7fb03f","f":"Légumes","long":1,"w":[1000,"sachet"],"b":"Simpl"},
  mais:{"n":"maïs en boîte égoutté","p":2.77193,"pr":3.0,"k":90,"u":"g","c":"#ffd43b","f":"Légumes","long":1,"w":[285,"boîte"],"b":"Simpl"},
  carotte:{"n":"carottes","p":1.99,"pr":0.8,"k":38,"u":"g","c":"#f07f26","f":"Légumes"},
  courgette:{"n":"courgettes","p":3.29,"pr":1.2,"k":18,"u":"g","c":"#7fae4a","f":"Légumes"},
  poivron:{"n":"poivrons","p":5.98,"pr":1.0,"k":28,"u":"g","c":"#e0402f","f":"Légumes"},
  poireau:{"n":"poireau","p":2.79,"pr":1.5,"k":30,"u":"g","c":"#a5c46a","f":"Légumes"},
  chou:{"n":"chou blanc","p":2.79,"pr":1.3,"k":27,"u":"g","c":"#d3e0a4","f":"Légumes","w":[1000,"pièce"],"est":1},
  champi:{"n":"champignons de Paris","p":4.95,"pr":2.5,"k":25,"u":"g","c":"#c9b199","f":"Légumes","w":[200,"barquette"]},
  butternut:{"n":"courge butternut","p":2.79,"pr":1.0,"k":40,"u":"g","c":"#f0a13c","f":"Légumes","w":[1000,"pièce"],"est":1},
  tomates:{"n":"tomates en boîte","p":1.725,"pr":1.2,"k":24,"u":"g","c":"#d93a26","f":"Légumes","long":1,"w":[400,"boîte"],"b":"pulpe au jus, Simpl"},
  oignon:{"n":"oignon","p":2.675,"pr":1.1,"k":40,"u":"g","c":"#e3cfe0","f":"Légumes"},
  banane:{"n":"banane","p":0.198,"pr":1.3,"k":107,"u":"pc","c":"#ffe07a","f":"Fruits et fruits à coque","pl":"bananes","g":120,"w":[5,"sachet"],"b":"Simpl"},
  pomme:{"n":"pomme","p":0.49,"pr":0.4,"k":80,"u":"pc","c":"#d2473b","f":"Fruits et fruits à coque","pl":"pommes","g":150,"b":"Pink Lady"},
  orange:{"n":"orange","p":0.198,"pr":1.0,"k":70,"u":"pc","c":"#ff9a1f","f":"Fruits et fruits à coque","pl":"oranges","g":150,"w":[5,"filet"],"b":"750 g, Simpl","est":1},
  poire:{"n":"poire","p":0.56,"pr":0.5,"k":90,"u":"pc","c":"#c9cf5a","f":"Fruits et fruits à coque","pl":"poires","g":160,"b":"Rochas","est":1},
  kiwi:{"n":"kiwi","p":0.79,"pr":0.8,"k":45,"u":"pc","c":"#8cbf3f","f":"Fruits et fruits à coque","pl":"kiwis","g":75},
  clem:{"n":"clémentine","p":0.18,"pr":0.5,"k":30,"u":"pc","c":"#ff8a1a","f":"Fruits et fruits à coque","pl":"clémentines","g":60,"est":1},
  rouge:{"n":"fruits rouges surgelés","p":7.78,"pr":1.0,"k":45,"u":"g","c":"#b0214f","f":"Fruits et fruits à coque","long":1,"w":[500,"sachet"],"b":"Carrefour"},
  noix:{"n":"cerneaux de noix","p":13.725,"pr":15.0,"k":690,"u":"g","c":"#b98a56","f":"Fruits et fruits à coque","long":1,"w":[400,"sachet"],"b":"Simpl"},
  amandes:{"n":"amandes","p":14.45,"pr":21.0,"k":620,"u":"g","c":"#b5713a","f":"Fruits et fruits à coque","long":1,"w":[200,"sachet"],"b":"Carrefour Original"},
  cacahuete:{"n":"beurre de cacahuète","p":7.66667,"pr":26.0,"k":610,"u":"g","c":"#b9793a","f":"Fruits et fruits à coque","long":1,"w":[450,"pot"],"b":"Carrefour Sensation"},
  coco:{"n":"lait de coco","p":4.45,"pr":1.5,"k":180,"u":"ml","c":"#f8f3e6","f":"Fruits et fruits à coque","long":1,"w":[200,"brique"],"b":"Carrefour"},
  citron:{"n":"citron","p":0.59,"pr":0.0,"k":10,"u":"pc","c":"#ffe23d","f":"Fruits et fruits à coque","pl":"citrons","g":80},
  miel:{"n":"miel","p":7.38,"pr":0.3,"k":320,"u":"g","c":"#eaa221","f":"Épicerie","long":1,"w":[500,"flacon"],"b":"Carrefour"},
  choco:{"n":"chocolat noir","p":7.95,"pr":8.0,"k":560,"u":"g","c":"#4d2a1c","f":"Épicerie","long":1,"w":[200,"tablette"],"b":"Simpl"},
  huile:{"n":"huile d'olive","p":6.75,"pr":0.0,"k":820,"u":"ml","c":"#d8c23a","f":"Épicerie","long":1,"w":[1000,"bouteille"],"b":"Simpl"},
  aubergine:{"n":"aubergine","p":2.76471,"pr":1,"k":25,"u":"g","c":"#5b2d6e","f":"Légumes","w":[340,"pièce"]},
  choufleur:{"n":"chou-fleur surgelé","p":1.29,"pr":2,"k":25,"u":"g","c":"#f4efdd","f":"Légumes","w":[1000,"sachet"],"b":"Simpl","long":1},
  quinoa:{"n":"quinoa","p":6.375,"pr":14,"k":365,"u":"g","c":"#e2cf9c","f":"Céréales et féculents","long":1,"w":[400,"paquet"],"b":"Carrefour Sensation"},
  sarrasin:{"n":"galettes de sarrasin","p":7.3,"pr":6,"k":190,"u":"g","c":"#9a7a55","f":"Céréales et féculents","w":[300,"paquet"],"b":"Reflets de France"},
  bun:{"n":"pains à burger","p":2.93939,"pr":9,"k":280,"u":"g","c":"#d9964a","f":"Céréales et féculents","w":[330,"paquet"],"b":"4 pains, Carrefour"},
  jambon:{"n":"jambon blanc","p":12.29412,"pr":20.5,"k":115,"u":"g","c":"#f0a9a4","f":"Viandes","w":[170,"barquette"],"b":"4 tranches, Herta"},
  saucisse:{"n":"saucisses de poulet (knacks)","p":5.95238,"pr":12.5,"k":230,"u":"g","c":"#c9794f","f":"Viandes","w":[210,"barquette"],"b":"Carrefour"},
  cabillaud:{"n":"filet de cabillaud surgelé","p":23.31667,"pr":18,"k":78,"u":"g","c":"#f6f1e6","f":"Poissons","long":1,"w":[600,"sachet"],"b":"Carrefour Extra"},
  ricotta:{"n":"ricotta","p":5.16,"pr":8,"k":150,"u":"g","c":"#fbf8ef","f":"Œufs et produits laitiers","w":[250,"pot"],"b":"Carrefour"},
  avocat:{"n":"avocat","pl":"avocats","p":0.99,"pr":2.5,"k":230,"u":"pc","g":140,"c":"#8fae3c","f":"Fruits et fruits à coque"},
  mangue:{"n":"mangue surgelée","p":8.86667,"pr":0.7,"k":62,"u":"g","c":"#ffab2e","f":"Fruits et fruits à coque","long":1,"w":[450,"sachet"],"b":"Carrefour"},
  ananas:{"n":"ananas en boîte égoutté","p":5.85294,"pr":0.4,"k":60,"u":"g","c":"#ffd84a","f":"Fruits et fruits à coque","long":1,"w":[340,"boîte"],"b":"Carrefour"}
};
// Nutri-Score de chaque produit : Open Food Facts, calcul 2023. En minuscule : estimé avec la même formule, sans note officielle.
const NS = Object.fromEntries("avoine:A pain:B riz:A pates:A semoule:A boulgour:A nouilles:B gnocchi:C tortilla:A pdt:a patate:b lait:B skyr:A fblanc:A cottage:C emmental:C mozza:C parmesan:D feta:D creme:D oeuf:A poulet:a cuisse:a dinde:a boeuf:b porc:a saumon:A colin:A crevettes:B thon:A sardine:B maquereau:A tofu:A lentilles:A corail:A pois:A rouges:A hblancs:A brocoli:A epinards:A hverts:A ppois:a mais:A carotte:a courgette:a poivron:a poireau:a chou:a champi:a butternut:a tomates:A oignon:a banane:A pomme:a orange:a poire:a kiwi:a clem:a rouge:A noix:A amandes:A cacahuete:C coco:E citron:a miel:e choco:E huile:B aubergine:a choufleur:A quinoa:A sarrasin:C bun:C jambon:C saucisse:d cabillaud:A ricotta:C avocat:a mangue:A ananas:A".split(" ").map(x => x.split(":")));
// m "b" petit-déjeuner, "d" dîner. t minutes. i quantités de base, ajustées au profil. four = demande un four. nb = se réchauffe mal.
const REC = [
 {id:"b-porridge",m:"b",n:"Porridge banane et cacahuète",t:8,i:{avoine:60,lait:250,skyr:60,banane:1,cacahuete:15},pl:"cannelle",
  s:["Verse les flocons et le lait dans une casserole. Chauffe à feu moyen 5 minutes en remuant.","Hors du feu, ajoute le skyr et mélange.","Coupe la banane en rondelles et pose-la dessus avec le beurre de cacahuète et un peu de cannelle."]},
 {id:"b-skyr",m:"b",n:"Bol de skyr, pomme et noix",t:5,i:{skyr:200,avoine:40,pomme:1,noix:12},pl:"miel, facultatif",
  s:["Verse le skyr dans un bol.","Coupe la pomme en dés, sans l'éplucher.","Ajoute les flocons, la pomme et les noix."]},
 {id:"b-oeufs",m:"b",n:"Œufs brouillés, tartines et orange",t:8,i:{oeuf:3,pain:70,orange:1,huile:5},pl:"sel, poivre",
  s:["Bats les œufs avec du sel et du poivre.","Fais-les cuire dans l'huile à feu doux 3 minutes, en remuant sans arrêt, jusqu'à ce qu'ils soient bien pris.","Sers avec le pain grillé et l'orange."]},
 {id:"b-pancakes",m:"b",n:"Pancakes avoine et banane",t:10,i:{oeuf:2,avoine:50,banane:1,skyr:60,huile:5},pl:"cannelle",
  s:["Écrase la banane, puis mélange-la avec les œufs et les flocons.","Chauffe l'huile dans une poêle et forme de petits pancakes. Compte 2 minutes par face.","Sers avec le skyr."]},
 {id:"b-overnight",m:"b",n:"Avoine de la veille au kiwi",t:5,i:{avoine:50,lait:150,skyr:130,kiwi:1,amandes:10},pl:"miel, facultatif",
  s:["La veille, mélange les flocons, le lait et le skyr dans un bocal.","Laisse au réfrigérateur toute la nuit.","Le matin, ajoute le kiwi en morceaux et les amandes."]},
 {id:"b-cottage",m:"b",n:"Tartines de cottage cheese et clémentines",t:5,i:{pain:80,cottage:90,skyr:100,clem:2,amandes:10},pl:"poivre",
  s:["Fais griller le pain.","Étale le cottage cheese et poivre.","Ajoute les quartiers de clémentine et les amandes concassées.","Sers le skyr à côté."]},
 {id:"b-fblanc",m:"b",n:"Fromage blanc, avoine et clémentines",t:5,i:{fblanc:250,avoine:40,amandes:12,clem:2},pl:"cannelle",
  s:["Verse le fromage blanc dans un bol.","Épluche les clémentines et sépare les quartiers.","Ajoute les flocons, les amandes et les clémentines."]},
 {id:"b-omelette",m:"b",n:"Omelette au fromage et pomme",t:8,i:{oeuf:2,emmental:25,pain:60,pomme:1,huile:5},pl:"sel, poivre",
  s:["Bats les œufs avec du sel et du poivre.","Fais-les cuire dans l'huile 3 minutes à feu moyen. Ajoute l'emmental, plie et laisse fondre.","Sers avec le pain et la pomme."]},
 {id:"b-perdu",m:"b",n:"Pain perdu à l'orange",t:10,i:{pain:80,oeuf:2,lait:100,skyr:30,orange:1,huile:5},pl:"cannelle",
  s:["Bats les œufs avec le lait et la cannelle.","Trempe le pain 1 minute de chaque côté.","Fais-le dorer dans l'huile, 3 minutes par face. Sers avec le skyr et l'orange en morceaux."]},
 {id:"b-tartines",m:"b",n:"Tartines cacahuète-banane et skyr",t:5,i:{pain:70,cacahuete:25,banane:1,skyr:120},pl:"rien",
  s:["Fais griller le pain et étale le beurre de cacahuète.","Pose la banane en rondelles dessus.","Sers le skyr à côté."]},

 {id:"d-poulet-brocoli",m:"d",n:"Poulet, riz complet et brocoli",t:30,i:{poulet:120,riz:70,brocoli:200,huile:10},pl:"ail, paprika, sel",
  s:["Lance la cuisson du riz selon le temps indiqué sur le paquet.","Cuis le brocoli surgelé 6 minutes à l'eau bouillante salée.","Coupe le poulet en morceaux et saisis-le dans l'huile avec l'ail et le paprika, 8 à 10 minutes, jusqu'à ce qu'il soit blanc à cœur.","Mélange le tout dans la poêle 1 minute."]},
 {id:"d-chili",m:"d",n:"Chili bœuf et haricots rouges",t:30,i:{boeuf:100,rouges:130,tomates:200,oignon:50,riz:40,huile:5},pl:"cumin, paprika, sel",
  s:["Lance la cuisson du riz selon le paquet.","Fais revenir l'oignon émincé dans l'huile 3 minutes, puis ajoute le bœuf et émiette-le 5 minutes.","Ajoute les tomates, les haricots rincés, le cumin et le paprika.","Laisse mijoter 15 minutes et sers avec le riz."]},
 {id:"d-dahl",m:"d",n:"Dahl de lentilles corail et œuf",t:30,i:{corail:90,epinards:100,tomates:100,coco:60,oeuf:1,riz:40,oignon:40,huile:5},pl:"curry, sel",
  s:["Lance la cuisson du riz selon le paquet.","Fais revenir l'oignon dans l'huile avec le curry, 3 minutes.","Ajoute les lentilles rincées, les tomates, et le lait de coco. Couvre d'eau, 1 cm au-dessus. Cuis 15 minutes en remuant.","Pendant ce temps, fais cuire l'œuf 10 minutes à l'eau bouillante.","Incorpore les épinards surgelés 5 minutes, puis sers avec le riz et l'œuf."]},
 {id:"d-pates-thon",m:"d",n:"Pâtes complètes thon et tomate",t:20,i:{pates:80,thon:95,tomates:200,oignon:50,huile:10},pl:"ail, origan, sel",
  s:["Cuis les pâtes selon le paquet.","Fais revenir l'oignon et l'ail dans l'huile 4 minutes.","Ajoute les tomates et l'origan, puis laisse réduire 8 minutes.","Ajoute le thon égoutté et les pâtes, puis mélange."]},
 {id:"d-saumon",m:"d",n:"Saumon, lentilles et poireau",t:30,i:{saumon:110,lentilles:50,poireau:150,carotte:80,huile:5},pl:"moutarde, sel, poivre",
  s:["Cuis les lentilles dans 3 fois leur volume d'eau, 25 minutes.","Émince le poireau et la carotte. Fais-les fondre dans l'huile 12 minutes à couvert.","Cuis le saumon à la poêle, 4 minutes côté peau puis 3 minutes de l'autre côté.","Mélange les lentilles et les légumes avec une cuillère de moutarde. Pose le saumon dessus."]},
 {id:"d-colin",m:"d",n:"Colin au citron, pommes de terre et haricots verts",t:30,i:{colin:170,pdt:250,hverts:200,citron:.5,huile:10},pl:"persil, sel, poivre",
  s:["Coupe les pommes de terre en dés et cuis-les 15 minutes à l'eau salée.","Cuis le colin dans la moitié de l'huile, 3 à 4 minutes par face, jusqu'à ce qu'il s'effeuille.","Cuis les haricots verts surgelés 8 minutes à l'eau, puis ajoute le reste d'huile.","Sers avec le jus de citron et le persil."]},
 {id:"d-curry",m:"d",n:"Curry de poulet et pois chiches",t:30,i:{poulet:90,pois:130,epinards:100,coco:80,riz:35,oignon:40,huile:5},pl:"curry, ail, sel",
  s:["Lance la cuisson du riz selon le paquet.","Fais dorer l'oignon et le poulet en dés dans l'huile, 6 minutes.","Ajoute le curry, le lait de coco, les pois chiches rincés et un fond d'eau. Laisse mijoter 12 minutes.","Ajoute les épinards surgelés 5 minutes et sers avec le riz."]},
 {id:"d-omelette",m:"d",nb:1,n:"Omelette aux pommes de terre et champignons",t:25,i:{oeuf:4,pdt:150,champi:120,emmental:20,huile:10},pl:"persil, sel, poivre",
  s:["Coupe les pommes de terre en petits dés. Cuis-les à la poêle dans l'huile, 12 minutes à couvert.","Ajoute les champignons émincés et cuis 5 minutes.","Verse les œufs battus et l'emmental. Laisse prendre à feu doux 5 minutes."]},
 {id:"d-dinde-chou",m:"d",n:"Sauté de dinde, chou et carottes",t:30,i:{dinde:120,chou:120,carotte:100,riz:70,huile:10},pl:"sauce soja, gingembre",
  s:["Lance la cuisson du riz selon le paquet.","Émince le chou, la carotte et la dinde.","Saisis la dinde dans l'huile 6 minutes, puis réserve-la.","Fais sauter les légumes 7 minutes. Remets la dinde avec la sauce soja et le gingembre, 1 minute."]},
 {id:"d-sardines",m:"d",n:"Semoule aux sardines et pois chiches",t:15,i:{sardine:95,pois:100,semoule:50,carotte:100,citron:.5,huile:5},pl:"cumin, sel",
  s:["Verse le même volume d'eau bouillante sur la semoule. Couvre 5 minutes.","Râpe la carotte et rince les pois chiches.","Mélange le tout avec l'huile, le jus de citron et le cumin.","Pose les sardines dessus."]},
 {id:"d-bolo",m:"d",n:"Bolognaise bœuf et lentilles",t:30,i:{pates:70,boeuf:70,lentilles:40,tomates:200,carotte:80,oignon:40,huile:5},pl:"origan, ail, sel",
  s:["Cuis les lentilles à l'eau 25 minutes.","Fais revenir l'oignon et la carotte en petits dés dans l'huile, 5 minutes. Ajoute le bœuf et émiette-le.","Ajoute les tomates et l'origan, puis laisse mijoter 15 minutes.","Cuis les pâtes. Mélange-les avec la sauce et les lentilles égouttées."]},
 {id:"d-tofu",m:"d",n:"Tofu sauté, brocoli et sauce cacahuète",t:30,i:{tofu:160,riz:70,brocoli:200,cacahuete:10,huile:10},pl:"sauce soja, ail",
  s:["Lance la cuisson du riz selon le paquet.","Essuie le tofu, coupe-le en dés et fais-le dorer dans l'huile 10 minutes.","Ajoute le brocoli surgelé et un fond d'eau. Couvre 7 minutes.","Délaye le beurre de cacahuète avec la sauce soja et 2 cuillères d'eau. Verse et mélange."]},
 {id:"d-shakshuka",m:"d",nb:1,n:"Shakshuka aux pois chiches et feta",t:25,i:{oeuf:3,tomates:250,pois:100,feta:25,pain:40,oignon:50,huile:5},pl:"cumin, paprika, sel",
  s:["Fais revenir l'oignon dans l'huile avec le cumin et le paprika, 4 minutes.","Ajoute les tomates et les pois chiches rincés. Laisse réduire 10 minutes.","Creuse un puits par œuf, casse les œufs dedans, couvre et cuis 6 à 8 minutes.","Émiette la feta et sers avec le pain."]},
 {id:"d-maquereau",m:"d",n:"Salade tiède au maquereau",t:25,i:{maquereau:125,pdt:200,hverts:200,oeuf:1,huile:5},pl:"moutarde, vinaigre, sel",
  s:["Coupe les pommes de terre et cuis-les 15 minutes à l'eau salée. Ajoute l'œuf dans la même eau pour les 10 dernières minutes.","Cuis les haricots verts surgelés 8 minutes à l'eau.","Mélange l'huile, la moutarde et le vinaigre.","Assemble les légumes, l'œuf coupé et le maquereau, puis assaisonne."]},
 {id:"d-dinde-pois",m:"d",n:"Pâtes à la dinde, petits pois et champignons",t:25,i:{dinde:90,ppois:130,pates:60,champi:80,huile:10},pl:"ail, thym, sel",
  s:["Cuis les pâtes selon le paquet et garde un peu d'eau de cuisson.","Saisis la dinde en lanières dans l'huile, 6 minutes.","Ajoute les champignons et l'ail, 5 minutes, puis les petits pois surgelés, 5 minutes.","Mélange avec les pâtes et un peu d'eau de cuisson."]},
 {id:"d-soupe",m:"d",n:"Soupe de lentilles et tartine au fromage",t:30,i:{lentilles:80,carotte:150,pdt:100,oignon:50,pain:60,emmental:30,huile:5},pl:"laurier, cumin, sel",
  s:["Fais revenir l'oignon dans l'huile 3 minutes.","Ajoute les carottes et la pomme de terre en petits dés, et les lentilles rincées. Couvre d'eau, 3 cm au-dessus.","Cuis 25 minutes à couvert et sale à la fin.","Pose le pain et l'emmental dans une poêle couverte 3 minutes, le temps que le fromage fonde."]},
 {id:"d-poulet-four",m:"d",four:1,n:"Poulet et patate douce au four",t:30,i:{poulet:130,patate:250,brocoli:150,huile:10},pl:"paprika, thym, sel",
  s:["Préchauffe le four à 210 °C.","Coupe la patate douce en petits dés, mélange-la avec la moitié de l'huile et enfourne 10 minutes.","Ajoute le brocoli et le poulet en morceaux avec le reste d'huile et le paprika.","Enfourne encore 15 à 18 minutes, jusqu'à ce que le poulet soit blanc à cœur."]},
 {id:"d-colin-four",m:"d",four:1,n:"Colin au four, butternut et lentilles",t:30,i:{colin:120,lentilles:60,butternut:250,citron:.5,huile:10},pl:"cumin, sel, poivre",
  s:["Préchauffe le four à 210 °C et cuis les lentilles à l'eau 25 minutes.","Coupe la courge en petits dés, ajoute l'huile et le cumin, puis enfourne 15 minutes.","Pose le colin sur la courge et enfourne encore 10 à 12 minutes.","Sers avec les lentilles et le jus de citron."]},
 {id:"b-muesli",m:"b",n:"Muesli maison aux fruits rouges",t:5,i:{skyr:200,avoine:50,rouge:80,noix:12},pl:"miel",
  s:["Décongèle les fruits rouges au micro-ondes, 1 minute.", "Verse le skyr dans un bol avec les flocons et les noix.", "Ajoute les fruits rouges et leur jus."]},
 {id:"b-choco",m:"b",n:"Porridge chocolat et poire",t:10,i:{avoine:60,lait:250,skyr:80,poire:1,choco:12},pl:"rien",
  s:["Cuis les flocons dans le lait à feu moyen, 5 minutes, en remuant.", "Hors du feu, ajoute le chocolat en morceaux et le skyr.", "Coupe la poire en dés et pose-la dessus."]},
 {id:"b-pommecuite",m:"b",n:"Porridge pomme et cannelle",t:10,i:{avoine:60,lait:250,skyr:80,pomme:1,amandes:12},pl:"cannelle",
  s:["Coupe la pomme en petits dés et mets-la dans une casserole avec les flocons, le lait et la cannelle.", "Cuis 7 minutes à feu moyen en remuant.", "Ajoute le skyr et les amandes."]},
 {id:"b-avoinebanane",m:"b",n:"Avoine de la veille banane et cacao",t:5,i:{avoine:55,lait:150,skyr:130,banane:1},pl:"cacao",
  s:["La veille, mélange les flocons, le lait, le skyr et une cuillère de cacao dans un bocal.", "Laisse au réfrigérateur toute la nuit.", "Ajoute la banane en rondelles le matin."]},
 {id:"b-avoinerouge",m:"b",n:"Avoine de la veille aux fruits rouges",t:5,i:{avoine:55,lait:150,skyr:140,rouge:80,amandes:10},pl:"miel",
  s:["La veille, mélange les flocons, le lait et le skyr dans un bocal.", "Ajoute les fruits rouges encore surgelés et laisse au réfrigérateur.", "Le matin, mélange et ajoute les amandes."]},
 {id:"b-smoothie",m:"b",n:"Smoothie banane, avoine et cacahuète",t:5,i:{lait:250,skyr:120,avoine:40,banane:1,cacahuete:15},pl:"rien",
  s:["Mets tous les ingrédients dans un mixeur.", "Mixe 1 minute, jusqu'à ce que ce soit lisse."]},
 {id:"b-smoothierouge",m:"b",n:"Smoothie fruits rouges et skyr",t:5,i:{lait:200,skyr:170,avoine:45,rouge:100,miel:10},pl:"rien",
  s:["Mets tous les ingrédients dans un mixeur, avec les fruits encore surgelés.", "Mixe 1 minute. Ajoute un peu d'eau si c'est trop épais."]},
 {id:"b-coque",m:"b",n:"Œufs à la coque et mouillettes",t:8,i:{oeuf:3,pain:80,clem:2,emmental:10},pl:"sel",
  s:["Plonge les œufs dans l'eau bouillante, 6 minutes pour un jaune coulant.", "Fais griller le pain avec l'emmental et coupe-le en bandes.", "Sers avec les clémentines."]},
 {id:"b-durs",m:"b",n:"Tartines d'œufs durs et kiwi",t:10,i:{oeuf:3,pain:80,kiwi:1,huile:5},pl:"moutarde, poivre",
  s:["Cuis les œufs 10 minutes à l'eau bouillante. Tu peux le faire la veille.", "Écrase-les avec l'huile et un peu de moutarde.", "Étale sur le pain grillé et sers avec le kiwi."]},
 {id:"b-epinards",m:"b",n:"Œufs brouillés aux épinards",t:10,i:{oeuf:3,epinards:80,pain:70,orange:1,huile:5},pl:"sel, poivre",
  s:["Fais fondre les épinards surgelés dans l'huile, 5 minutes.", "Ajoute les œufs battus et remue à feu doux 3 minutes.", "Sers avec le pain grillé et l'orange."]},
 {id:"b-croque",m:"b",n:"Croque œuf et emmental",t:10,i:{pain:80,oeuf:2,emmental:25,pomme:1,huile:5},pl:"poivre",
  s:["Fais cuire les œufs à la poêle dans l'huile, 3 minutes.", "Pose-les entre deux tranches de pain avec l'emmental.", "Fais dorer 2 minutes par face. Sers avec la pomme."]},
 {id:"b-wrap",m:"b",n:"Wrap œufs et fromage",t:10,i:{tortilla:62,oeuf:3,emmental:15,clem:2,huile:5},pl:"paprika, sel",
  s:["Fais des œufs brouillés dans l'huile, 3 minutes.", "Garnis la tortilla avec les œufs et l'emmental, puis roule-la.", "Fais-la dorer 1 minute à la poêle. Sers avec les clémentines."]},
 {id:"b-miel",m:"b",n:"Cottage cheese, poire et noix",t:5,i:{cottage:90,skyr:120,poire:1,noix:12,avoine:30,miel:8},pl:"rien",
  s:["Mélange le cottage cheese et le skyr dans un bol.", "Ajoute la poire en dés, les flocons et les noix.", "Termine avec le miel."]},
 {id:"b-blancrouge",m:"b",n:"Fromage blanc, fruits rouges et chocolat",t:5,i:{fblanc:270,avoine:45,rouge:80,choco:10},pl:"rien",
  s:["Verse le fromage blanc dans un bol avec les flocons.", "Ajoute les fruits rouges décongelés.", "Râpe le chocolat dessus."]},
 {id:"b-galette",m:"b",n:"Galette d'avoine salée au fromage",t:10,i:{avoine:50,oeuf:2,emmental:20,orange:1,lait:50,huile:5},pl:"sel, poivre",
  s:["Mélange les flocons, les œufs, le lait et l'emmental.", "Verse dans une poêle chaude huilée et cuis 4 minutes par face.", "Sers avec l'orange."]},
 {id:"b-ricotte",m:"b",n:"Tartines skyr, banane et miel",t:5,i:{pain:80,skyr:190,banane:1,miel:10},pl:"cannelle",
  s:["Fais griller le pain.", "Étale une partie du skyr et ajoute la banane en rondelles et le miel.", "Mange le reste du skyr à côté."]},
 {id:"d-porc-pommes",m:"d",n:"Filet mignon de porc, pommes et haricots verts",t:30,i:{porc:150,pomme:1,hverts:200,pdt:200,huile:10},pl:"moutarde, thym, sel",
  s:["Coupe les pommes de terre en dés et cuis-les 15 minutes à l'eau salée. Ajoute les haricots verts 8 minutes avant la fin.", "Coupe le porc en tranches de 2 cm et saisis-le dans l'huile, 4 à 5 minutes par face.", "Ajoute la pomme en quartiers et laisse dorer 5 minutes.", "Déglace avec un fond d'eau et la moutarde, puis sers."]},
 {id:"d-porc-riz",m:"d",n:"Porc sauté au poivron et riz",t:30,i:{porc:140,poivron:150,oignon:50,riz:70,huile:10},pl:"sauce soja, ail, gingembre",
  s:["Lance la cuisson du riz selon le paquet.", "Coupe le porc en lanières et saisis-le dans l'huile, 6 minutes. Réserve.", "Fais sauter le poivron et l'oignon 7 minutes avec l'ail.", "Remets le porc avec la sauce soja et le gingembre, 2 minutes."]},
 {id:"d-porc-lentilles",m:"d",n:"Mijoté de porc aux lentilles",t:30,i:{porc:100,lentilles:60,carotte:120,oignon:50,pdt:100,huile:5},pl:"laurier, thym, sel",
  s:["Fais dorer le porc en dés et l'oignon dans l'huile, 5 minutes.", "Ajoute les lentilles rincées, la carotte et la pomme de terre en dés.", "Couvre d'eau, 2 cm au-dessus, et ajoute le laurier.", "Cuis 25 minutes à couvert et sale à la fin."]},
 {id:"d-crevettes-nouilles",m:"d",n:"Nouilles sautées aux crevettes",t:20,i:{crevettes:150,nouilles:70,carotte:80,chou:100,oeuf:1,huile:10},pl:"sauce soja, ail",
  s:["Cuis les nouilles selon le paquet.", "Fais sauter le chou et la carotte émincés dans l'huile, 6 minutes.", "Pousse les légumes, verse l'œuf battu et remue 1 minute.", "Ajoute les crevettes, les nouilles et la sauce soja, 3 minutes."]},
 {id:"d-crevettes-curry",m:"d",n:"Curry de crevettes et pois chiches",t:25,i:{crevettes:130,pois:130,coco:80,tomates:100,riz:50,oignon:40,huile:5},pl:"curry, ail, sel",
  s:["Lance la cuisson du riz selon le paquet.", "Fais revenir l'oignon et l'ail dans l'huile avec le curry, 4 minutes.", "Ajoute les tomates, le lait de coco et les pois chiches. Laisse mijoter 10 minutes.", "Ajoute les crevettes 3 minutes et sers."]},
 {id:"d-crevettes-pates",m:"d",n:"Pâtes aux crevettes, ail et courgettes",t:20,i:{crevettes:150,pates:80,courgette:200,huile:10},pl:"ail, persil, poivre",
  s:["Cuis les pâtes selon le paquet.", "Fais dorer les courgettes en rondelles dans l'huile, 8 minutes.", "Ajoute l'ail et les crevettes, 3 minutes.", "Mélange avec les pâtes et le persil."]},
 {id:"d-saumon-pates",m:"d",n:"Pâtes au saumon et épinards",t:20,i:{saumon:125,pates:80,epinards:100,creme:40},pl:"citron en bouteille, poivre",
  s:["Cuis les pâtes selon le paquet.", "Fais cuire les épinards surgelés dans une poêle, 6 minutes.", "Ajoute le saumon en dés et cuis 5 minutes.", "Ajoute la crème et les pâtes, puis mélange."]},
 {id:"d-saumon-riz",m:"d",n:"Bol de saumon, riz et brocoli",t:25,i:{saumon:125,riz:75,brocoli:200,carotte:60},pl:"sauce soja, gingembre",
  s:["Lance la cuisson du riz selon le paquet.", "Cuis le brocoli 6 minutes à la vapeur ou à l'eau.", "Cuis le saumon à la poêle, 4 minutes par face.", "Assemble avec la carotte râpée et arrose de sauce soja."]},
 {id:"d-saumon-four",m:"d",four:1,n:"Saumon au four, patate douce et haricots verts",t:30,i:{saumon:130,patate:250,hverts:200,huile:8},pl:"aneth, sel, poivre",
  s:["Préchauffe le four à 210 °C.", "Coupe la patate douce en petits dés, ajoute l'huile et enfourne 15 minutes.", "Pose le saumon à côté et enfourne encore 12 minutes.", "Cuis les haricots verts 8 minutes à l'eau et sers."]},
 {id:"d-colin-riz",m:"d",n:"Colin sauce tomate et riz",t:25,i:{colin:180,riz:75,tomates:200,oignon:50,poivron:100,huile:8},pl:"ail, paprika, sel",
  s:["Lance la cuisson du riz selon le paquet.", "Fais revenir l'oignon et le poivron dans l'huile, 6 minutes.", "Ajoute les tomates et le paprika, 5 minutes.", "Pose le colin encore surgelé dans la sauce, couvre et cuis 10 à 12 minutes."]},
 {id:"d-colin-coco",m:"d",n:"Colin au lait de coco et légumes",t:25,i:{colin:180,coco:80,carotte:100,courgette:150,riz:70},pl:"curry, sel",
  s:["Lance la cuisson du riz selon le paquet.", "Cuis la carotte et la courgette en dés avec le lait de coco et le curry, 8 minutes.", "Ajoute le colin et couvre 10 à 12 minutes.", "Émiette grossièrement et sers sur le riz."]},
 {id:"d-colin-semoule",m:"d",n:"Colin aux épices, pois chiches et semoule",t:25,i:{colin:140,pois:130,semoule:60,carotte:100,courgette:100,huile:8},pl:"cumin, paprika, sel",
  s:["Fais revenir la carotte et la courgette dans l'huile avec les épices, 6 minutes.", "Ajoute les pois chiches et un verre d'eau, 5 minutes.", "Pose le colin dessus, couvre et cuis 10 à 12 minutes.", "Couvre la semoule d'eau bouillante 5 minutes et sers."]},
 {id:"d-thon-riz",m:"d",n:"Salade de riz, thon et maïs",t:25,i:{thon:130,riz:75,mais:80,poivron:100,huile:10},pl:"vinaigre, moutarde, sel",
  s:["Cuis le riz selon le paquet, puis rince-le à l'eau froide.", "Coupe le poivron en petits dés.", "Mélange avec le thon égoutté et le maïs.", "Assaisonne avec l'huile, la moutarde et le vinaigre."]},
 {id:"d-thon-blancs",m:"d",n:"Haricots blancs au thon et à la tomate",t:15,i:{thon:130,hblancs:200,tomates:200,oignon:50,pain:50,huile:8},pl:"ail, origan, sel",
  s:["Fais revenir l'oignon et l'ail dans l'huile, 4 minutes.", "Ajoute les tomates et les haricots rincés, 7 minutes.", "Ajoute le thon égoutté et l'origan, 2 minutes.", "Sers avec le pain."]},
 {id:"d-thon-gratin",m:"d",four:1,n:"Gratin de pâtes au thon et brocoli",t:30,i:{thon:130,pates:75,brocoli:150,creme:40,emmental:20},pl:"muscade, sel",
  s:["Préchauffe le four à 210 °C.", "Cuis les pâtes et ajoute le brocoli 5 minutes avant la fin.", "Mélange avec le thon et la crème dans un plat.", "Couvre d'emmental et enfourne 12 minutes."]},
 {id:"d-thon-pdt",m:"d",n:"Pommes de terre farcies au thon",t:25,i:{thon:130,pdt:300,skyr:60,mais:60,emmental:15},pl:"ciboulette, sel, poivre",
  s:["Pique les pommes de terre et cuis-les au micro-ondes, 10 à 12 minutes.", "Mélange le thon, le skyr, le maïs et la ciboulette.", "Ouvre les pommes de terre et garnis-les.", "Ajoute l'emmental et repasse 1 minute au micro-ondes."]},
 {id:"d-sardines-pates",m:"d",n:"Pâtes aux sardines et citron",t:20,i:{sardine:95,pates:85,tomates:150,ppois:100,citron:.5},pl:"ail, persil, poivre",
  s:["Cuis les pâtes selon le paquet. Ajoute les petits pois 5 minutes avant la fin.", "Fais réduire les tomates avec l'ail, 7 minutes.", "Ajoute les sardines en morceaux et le jus de citron.", "Mélange avec les pâtes et le persil."]},
 {id:"d-sardines-pdt",m:"d",n:"Pommes de terre, sardines et lentilles",t:30,i:{sardine:95,pdt:200,lentilles:50,carotte:80},pl:"moutarde, vinaigre, sel",
  s:["Cuis les lentilles à l'eau, 25 minutes.", "Cuis les pommes de terre et la carotte en dés à l'eau salée, 15 minutes.", "Prépare une sauce avec la moutarde, le vinaigre et l'huile de la boîte.", "Mélange et pose les sardines dessus."]},
 {id:"d-maquereau-riz",m:"d",n:"Riz au maquereau et légumes",t:25,i:{maquereau:125,riz:75,ppois:120,carotte:80,oeuf:1},pl:"sauce soja, gingembre",
  s:["Cuis le riz selon le paquet.", "Cuis la carotte en dés et les petits pois à l'eau, 7 minutes.", "Fais une petite omelette et coupe-la en lanières.", "Mélange le tout avec le maquereau et la sauce soja."]},
 {id:"d-poulet-pates",m:"d",n:"Pâtes au poulet et champignons",t:25,i:{poulet:130,pates:75,champi:120,creme:40,oignon:40},pl:"ail, thym, sel",
  s:["Cuis les pâtes selon le paquet.", "Fais dorer le poulet en dés et l'oignon dans une poêle, 8 minutes.", "Ajoute les champignons et l'ail, 6 minutes.", "Ajoute la crème et les pâtes, puis mélange."]},
 {id:"d-poulet-fajitas",m:"d",n:"Fajitas de poulet et haricots rouges",t:25,i:{poulet:110,tortilla:124,rouges:80,poivron:120,oignon:50,huile:8},pl:"cumin, paprika, sel",
  s:["Fais sauter le poivron et l'oignon émincés dans l'huile, 7 minutes.", "Ajoute le poulet en lanières et les épices, 8 minutes.", "Ajoute les haricots rincés, 2 minutes.", "Réchauffe les tortillas et garnis-les."]},
 {id:"d-poulet-coco",m:"d",n:"Poulet coco, carottes et riz",t:30,i:{poulet:140,coco:80,carotte:150,riz:70},pl:"curry, ail, sel",
  s:["Lance la cuisson du riz selon le paquet.", "Fais dorer le poulet en dés avec le curry, 5 minutes.", "Ajoute la carotte en fines rondelles, le lait de coco et un fond d'eau.", "Couvre et cuis 15 minutes."]},
 {id:"d-poulet-semoule",m:"d",n:"Poulet façon couscous",t:30,i:{poulet:110,semoule:70,pois:100,carotte:100,courgette:120,tomates:100,huile:5},pl:"cumin, paprika, sel",
  s:["Fais dorer le poulet en morceaux dans l'huile avec les épices, 5 minutes.", "Ajoute la carotte, la courgette, les tomates et un verre d'eau.", "Couvre et cuis 18 minutes. Ajoute les pois chiches 5 minutes avant la fin.", "Couvre la semoule d'eau bouillante 5 minutes et sers."]},
 {id:"d-poulet-basq",m:"d",n:"Poulet aux poivrons et boulgour",t:30,i:{poulet:140,poivron:180,tomates:200,oignon:50,boulgour:65,huile:8},pl:"ail, piment doux, sel",
  s:["Cuis le boulgour selon le paquet.", "Fais dorer le poulet dans l'huile, 5 minutes, puis réserve-le.", "Fais fondre l'oignon et le poivron 8 minutes.", "Ajoute les tomates et le poulet, puis laisse mijoter 12 minutes."]},
 {id:"d-cuisses",m:"d",four:1,n:"Cuisses de poulet rôties et pommes de terre",t:55,i:{cuisse:320,pdt:250,carotte:150,huile:5},pl:"thym, ail, paprika, sel",
  s:["Préchauffe le four à 200 °C.", "Coupe les pommes de terre et les carottes en morceaux et étale-les dans un plat avec l'huile.", "Pose les cuisses dessus avec le paprika et le thym.", "Enfourne 45 minutes, jusqu'à ce que le jus de la cuisse soit clair."]},
 {id:"d-cuisses-riz",m:"d",n:"Riz au poulet en cocotte",t:50,i:{cuisse:300,riz:75,ppois:100,carotte:100,oignon:50},pl:"laurier, curcuma, sel",
  s:["Fais dorer les cuisses dans une cocotte, 8 minutes.", "Ajoute l'oignon, la carotte et le riz, puis remue 1 minute.", "Couvre d'eau, 1 cm au-dessus, et ajoute le laurier.", "Cuis 35 minutes à couvert à feu doux. Ajoute les petits pois 8 minutes avant la fin."]},
 {id:"d-dinde-creme",m:"d",n:"Dinde moutarde, haricots verts et riz",t:25,i:{dinde:140,hverts:200,riz:70,creme:40},pl:"moutarde, sel, poivre",
  s:["Lance la cuisson du riz selon le paquet.", "Cuis les haricots verts 8 minutes à l'eau.", "Saisis la dinde en lanières, 7 minutes.", "Ajoute la crème et la moutarde, 2 minutes, puis sers."]},
 {id:"d-dinde-chili",m:"d",n:"Chili de dinde et maïs",t:30,i:{dinde:100,rouges:130,mais:80,tomates:200,oignon:50,riz:50,huile:5},pl:"cumin, paprika, sel",
  s:["Lance la cuisson du riz selon le paquet.", "Fais dorer l'oignon et la dinde en petits dés dans l'huile, 6 minutes.", "Ajoute les tomates, les haricots, le maïs et les épices.", "Laisse mijoter 15 minutes."]},
 {id:"d-dinde-gnocchis",m:"d",n:"Gnocchis poêlés, dinde et épinards",t:20,i:{dinde:130,gnocchi:200,epinards:120,emmental:15,huile:8},pl:"ail, muscade, sel",
  s:["Fais dorer les gnocchis dans l'huile, 6 minutes, puis réserve-les.", "Saisis la dinde en dés, 6 minutes.", "Ajoute les épinards surgelés et l'ail, 6 minutes.", "Remets les gnocchis avec l'emmental et mélange."]},
 {id:"d-dinde-butternut",m:"d",n:"Dinde, butternut et boulgour",t:30,i:{dinde:140,butternut:250,boulgour:65,oignon:40,huile:8},pl:"cumin, sel",
  s:["Cuis le boulgour selon le paquet.", "Fais revenir l'oignon et la courge en petits dés dans l'huile. Couvre 15 minutes.", "Saisis la dinde en lanières à part, 7 minutes.", "Mélange le tout avec le cumin."]},
 {id:"d-hachis",m:"d",four:1,n:"Hachis parmentier",t:40,i:{boeuf:130,pdt:250,oignon:60,carotte:80,lait:50,emmental:15},pl:"muscade, sel, poivre",
  s:["Cuis les pommes de terre 18 minutes à l'eau salée, puis écrase-les avec le lait.", "Fais revenir l'oignon, la carotte râpée et le bœuf, 8 minutes.", "Mets la viande dans un plat, couvre de purée et d'emmental.", "Enfourne 15 minutes à 210 °C."]},
 {id:"d-boeuf-riz",m:"d",n:"Riz sauté au bœuf et brocoli",t:25,i:{boeuf:140,riz:75,brocoli:180,oignon:40},pl:"sauce soja, ail, gingembre",
  s:["Cuis le riz selon le paquet.", "Fais dorer le bœuf et l'oignon, 6 minutes, en émiettant.", "Ajoute le brocoli surgelé, l'ail et un fond d'eau. Couvre 7 minutes.", "Ajoute le riz et la sauce soja, 2 minutes."]},
 {id:"d-boulettes",m:"d",n:"Boulettes de bœuf, tomate et semoule",t:30,i:{boeuf:130,semoule:65,tomates:200,courgette:150,oignon:40,huile:5},pl:"cumin, persil, sel",
  s:["Mélange le bœuf avec le cumin, le persil et la moitié de l'oignon. Forme des boulettes.", "Fais-les dorer dans l'huile, 6 minutes.", "Ajoute la courgette, le reste d'oignon et les tomates, puis couvre 15 minutes.", "Couvre la semoule d'eau bouillante 5 minutes et sers."]},
 {id:"d-burrito",m:"d",n:"Burrito bœuf et haricots rouges",t:25,i:{boeuf:90,tortilla:124,rouges:100,mais:50,tomates:100,emmental:15},pl:"cumin, paprika, sel",
  s:["Fais dorer le bœuf en l'émiettant, 5 minutes.", "Ajoute les haricots, le maïs, les tomates et les épices, 10 minutes.", "Garnis les tortillas avec l'emmental et roule-les.", "Fais-les dorer 2 minutes par face."]},
 {id:"d-lasagnes",m:"d",four:1,n:"Pâtes au four, lentilles et mozzarella",t:40,i:{pates:75,corail:50,tomates:250,mozza:80,carotte:80,oignon:40,huile:5},pl:"origan, ail, sel",
  s:["Fais revenir l'oignon et la carotte râpée dans l'huile, 5 minutes.", "Ajoute les lentilles, les tomates et un verre d'eau. Cuis 15 minutes.", "Cuis les pâtes 2 minutes de moins que sur le paquet, puis mélange-les à la sauce.", "Mets dans un plat, couvre de mozzarella et enfourne 12 minutes à 210 °C."]},
 {id:"d-corail-coco",m:"d",n:"Soupe de lentilles corail et patate douce",t:30,i:{corail:95,patate:150,carotte:100,coco:50,skyr:80,oignon:40,pain:40},pl:"curry, sel",
  s:["Fais revenir l'oignon avec le curry et un fond d'eau, 3 minutes.", "Ajoute les lentilles, la patate douce et la carotte en dés. Couvre d'eau, 3 cm au-dessus.", "Cuis 20 minutes, puis mixe avec le lait de coco.", "Sers avec une cuillère de skyr et le pain. Mange le reste du skyr en dessert."]},
 {id:"d-lentilles-feta",m:"d",n:"Lentilles, butternut et feta",t:30,i:{lentilles:85,butternut:250,feta:60,epinards:80,skyr:60,huile:8},pl:"vinaigre, cumin, sel",
  s:["Cuis les lentilles à l'eau, 25 minutes.", "Fais dorer la courge en petits dés dans l'huile, 15 minutes à couvert.", "Ajoute les épinards surgelés, 5 minutes.", "Mélange le tout, émiette la feta et sers le skyr en dessert."]},
 {id:"d-pois-epinards",m:"d",n:"Pois chiches aux épinards, œufs et riz",t:25,i:{pois:200,epinards:150,oeuf:2,tomates:150,riz:50,skyr:50,huile:8},pl:"cumin, ail, sel",
  s:["Cuis le riz selon le paquet et les œufs 10 minutes à l'eau.", "Fais revenir l'ail et le cumin dans l'huile, 1 minute.", "Ajoute les tomates, les épinards et les pois chiches, 12 minutes.", "Sers avec les œufs durs et une cuillère de skyr."]},
 {id:"d-chili-veg",m:"d",n:"Chili végétarien au tofu",t:30,i:{tofu:120,rouges:160,mais:60,tomates:200,poivron:100,riz:50,oignon:40,huile:8},pl:"cumin, paprika, sel",
  s:["Lance la cuisson du riz selon le paquet.", "Émiette le tofu et fais-le dorer dans l'huile avec l'oignon, 7 minutes.", "Ajoute le poivron, les tomates, les haricots, le maïs et les épices.", "Laisse mijoter 15 minutes."]},
 {id:"d-tofu-nouilles",m:"d",n:"Nouilles au tofu et légumes",t:25,i:{tofu:180,nouilles:75,carotte:80,champi:100,ppois:80,huile:8},pl:"sauce soja, ail",
  s:["Fais dorer le tofu en dés dans l'huile, 10 minutes, puis réserve-le.", "Cuis les nouilles selon le paquet.", "Fais sauter les légumes et l'ail, 8 minutes.", "Mélange le tout avec la sauce soja."]},
 {id:"d-quesadillas",m:"d",n:"Quesadillas haricots rouges et fromage",t:20,i:{tortilla:124,rouges:150,emmental:50,poivron:100,skyr:80},pl:"cumin, paprika",
  s:["Écrase la moitié des haricots avec les épices.", "Garnis les tortillas avec les haricots, le poivron en dés et l'emmental. Plie-les.", "Fais-les dorer à la poêle, 3 minutes par face.", "Sers avec le skyr en sauce."]},
 {id:"d-riz-oeufs",m:"d",nb:1,n:"Riz sauté aux œufs et petits pois",t:20,i:{oeuf:4,riz:70,ppois:150,carotte:80,huile:8},pl:"sauce soja, gingembre",
  s:["Cuis le riz selon le paquet.", "Fais sauter la carotte en petits dés et les petits pois dans l'huile, 7 minutes.", "Pousse les légumes, verse les œufs battus et remue 2 minutes.", "Ajoute le riz et la sauce soja, 2 minutes."]},
 {id:"d-tortilla",m:"d",nb:1,n:"Tortilla de pommes de terre et poivron",t:30,i:{oeuf:4,pdt:250,poivron:120,oignon:50,skyr:80,huile:10},pl:"sel, poivre",
  s:["Fais cuire les pommes de terre en fines tranches et l'oignon dans l'huile, 15 minutes à couvert.", "Ajoute le poivron en dés, 5 minutes.", "Verse les œufs battus et cuis à feu doux 6 minutes, puis retourne avec une assiette.", "Sers avec le skyr en dessert."]},
 {id:"d-carbo",m:"d",nb:1,n:"Pâtes aux œufs, parmesan et petits pois",t:20,i:{pates:80,oeuf:2,parmesan:25,ppois:120,dinde:50},pl:"poivre, sel",
  s:["Cuis les pâtes selon le paquet. Ajoute les petits pois 5 minutes avant la fin.", "Fais dorer la dinde en petits dés, 5 minutes.", "Bats les œufs avec le parmesan et le poivre.", "Hors du feu, mélange les pâtes très chaudes avec les œufs et un peu d'eau de cuisson."]},
 {id:"d-mozza-pois",m:"d",four:1,n:"Gnocchis au four, tomate et mozzarella",t:25,i:{gnocchi:200,tomates:200,mozza:100,poulet:70,epinards:80},pl:"origan, ail, sel",
  s:["Préchauffe le four à 210 °C.", "Fais dorer le poulet en petits dés, 5 minutes, puis ajoute les tomates, l'ail et les épinards, 6 minutes.", "Mélange avec les gnocchis crus dans un plat et couvre de mozzarella.", "Enfourne 15 minutes."]},
 {id:"b-bananabread",m:"b",n:"Gâteau minute banane et chocolat au micro-ondes",t:8,i:{avoine:50,oeuf:2,banane:1,choco:10,skyr:80},pl:"levure",
  s:["Écrase la banane dans un grand bol, puis mélange avec les œufs, les flocons et une pincée de levure.", "Ajoute le chocolat en morceaux.", "Cuis 2 à 3 minutes au micro-ondes, jusqu'à ce que le centre soit pris.", "Sers avec le skyr."]},
 {id:"b-avocat",m:"b",n:"Tartines avocat et œufs",t:10,i:{pain:80,avocat:.5,oeuf:3,clem:1},pl:"citron en bouteille, piment, sel",
  s:["Cuis les œufs 7 minutes à l'eau bouillante, puis écale-les.", "Écrase l'avocat avec un peu de citron et de sel.", "Étale-le sur le pain grillé et ajoute les œufs coupés.", "Sers avec la clémentine."]},
 {id:"b-jambon",m:"b",n:"Tartines jambon, fromage et pomme",t:5,i:{pain:90,jambon:60,emmental:20,skyr:60,pomme:1},pl:"moutarde",
  s:["Fais griller le pain et étale un peu de moutarde.", "Ajoute le jambon et l'emmental.", "Sers avec la pomme et le skyr."]},
 {id:"b-omelettejambon",m:"b",n:"Omelette jambon et champignons",t:10,i:{oeuf:3,jambon:40,champi:60,pain:60,orange:1,huile:5},pl:"poivre",
  s:["Fais dorer les champignons émincés dans l'huile, 4 minutes.", "Ajoute le jambon en lanières et les œufs battus.", "Cuis 3 minutes à feu moyen et plie. Sers avec le pain et l'orange."]},
 {id:"b-galettesarr",m:"b",n:"Galette de sarrasin, œuf et fromage",t:8,i:{sarrasin:55,oeuf:2,emmental:25,jambon:30,pomme:1},pl:"poivre",
  s:["Pose la galette dans une poêle chaude.", "Casse les œufs dessus, ajoute l'emmental et le jambon.", "Replie les bords et cuis 4 à 5 minutes, jusqu'à ce que le blanc soit pris.", "Sers avec la pomme."]},
 {id:"b-tropical",m:"b",n:"Porridge coco et mangue",t:10,i:{avoine:60,lait:200,coco:40,skyr:120,mangue:100},pl:"rien",
  s:["Cuis les flocons avec le lait et le lait de coco, 5 minutes, en remuant.", "Hors du feu, ajoute le skyr.", "Termine avec la mangue décongelée en dés."]},
 {id:"b-smoothiemangue",m:"b",n:"Smoothie mangue et skyr",t:5,i:{lait:200,skyr:180,mangue:130,avoine:45},pl:"rien",
  s:["Mets tout dans un mixeur, avec la mangue encore surgelée.", "Mixe 1 minute. Ajoute un peu d'eau si c'est trop épais."]},
 {id:"b-smoothiechoco",m:"b",n:"Smoothie chocolat, banane et cacahuète",t:5,i:{lait:250,skyr:120,banane:1,cacahuete:20,avoine:30},pl:"cacao",
  s:["Mets tout dans un mixeur avec une cuillère de cacao.", "Mixe 1 minute, jusqu'à ce que ce soit lisse."]},
 {id:"b-ricottamiel",m:"b",n:"Tartines ricotta, poire et noix",t:5,i:{pain:80,ricotta:120,poire:1,noix:12,skyr:80,miel:8},pl:"cannelle",
  s:["Fais griller le pain et étale la ricotta.", "Ajoute la poire en lamelles, les noix et le miel.", "Sers avec le skyr."]},
 {id:"b-pancakerouge",m:"b",n:"Pancakes de skyr aux fruits rouges",t:10,i:{oeuf:2,avoine:50,skyr:120,rouge:80,huile:5},pl:"levure",
  s:["Mélange les œufs, les flocons, la moitié du skyr et une pincée de levure.", "Cuis de petits pancakes dans l'huile, 2 minutes par face.", "Sers avec le reste du skyr et les fruits rouges."]},
 {id:"b-semoule",m:"b",n:"Semoule au lait, orange et amandes",t:10,i:{lait:300,semoule:45,skyr:120,orange:1,amandes:12},pl:"cannelle",
  s:["Fais chauffer le lait avec la cannelle.", "Verse la semoule en pluie et remue 4 minutes à feu doux.", "Hors du feu, ajoute le skyr.", "Sers avec l'orange en morceaux et les amandes."]},
 {id:"b-tiramisu",m:"b",n:"Avoine de la veille façon tiramisu",t:5,i:{avoine:50,lait:120,skyr:120,ricotta:60,banane:1},pl:"café, cacao",
  s:["La veille, mélange les flocons, le lait et un fond de café froid.", "Recouvre avec le skyr et la ricotta mélangés.", "Laisse au réfrigérateur toute la nuit.", "Le matin, saupoudre de cacao et ajoute la banane."]},
 {id:"b-pommeskyr",m:"b",n:"Pommes poêlées, skyr et avoine croustillante",t:10,i:{pomme:2,skyr:220,avoine:45,amandes:12,miel:8},pl:"cannelle",
  s:["Fais dorer les pommes en dés avec un fond d'eau et la cannelle, 6 minutes.", "Fais griller les flocons et les amandes à sec, 2 minutes.", "Verse le skyr dans un bol et ajoute le tout avec le miel."]},
 {id:"b-muffin",m:"b",four:1,n:"Muffins salés œufs et épinards",t:25,i:{oeuf:3,epinards:70,emmental:15,pain:60,clem:2},pl:"sel, poivre",
  s:["Préchauffe le four à 180 °C.", "Fais décongeler et égoutter les épinards.", "Mélange-les avec les œufs battus et l'emmental, puis verse dans des moules à muffins.", "Enfourne 15 minutes. Prépare-les la veille et sers avec le pain et les clémentines."]},
 {id:"b-avoinecarotte",m:"b",n:"Porridge façon carrot cake",t:10,i:{avoine:60,lait:220,carotte:60,skyr:120,noix:12,miel:8},pl:"cannelle",
  s:["Râpe finement la carotte.", "Cuis-la avec les flocons, le lait et la cannelle, 7 minutes, en remuant.", "Hors du feu, ajoute la moitié du skyr.", "Termine avec le reste du skyr, les noix et le miel."]},
 {id:"b-cottageoeuf",m:"b",n:"Bol salé cottage cheese, œufs et avocat",t:10,i:{cottage:90,oeuf:2,avocat:.5,pain:60},pl:"poivre, piment, sel",
  s:["Cuis les œufs 8 minutes à l'eau bouillante.", "Verse le cottage cheese dans un bol, puis ajoute l'avocat en dés et les œufs coupés.", "Poivre et sers avec le pain grillé."]},
 {id:"d-burger",m:"d",four:1,n:"Burger de bœuf maison et patate douce",t:30,i:{boeuf:120,bun:80,patate:220,emmental:15,oignon:40,huile:8},pl:"moutarde, cornichons, sel",
  s:["Coupe la patate douce en frites, ajoute l'huile et enfourne 25 minutes à 210 °C.", "Forme un steak et cuis-le 4 minutes par face, bien cuit à cœur.", "Fais dorer l'oignon dans la même poêle.", "Assemble avec l'emmental et la moutarde."]},
 {id:"d-burgerpoulet",m:"d",four:1,n:"Burger de poulet croustillant",t:30,i:{poulet:140,bun:80,avoine:25,oeuf:1,chou:100,skyr:50,huile:8},pl:"paprika, moutarde, sel",
  s:["Trempe le poulet dans l'œuf battu, puis dans les flocons mélangés au paprika.", "Arrose d'huile et enfourne 18 minutes à 210 °C.", "Mélange le chou râpé avec le skyr et la moutarde.", "Assemble le tout dans le pain."]},
 {id:"d-pizzatortilla",m:"d",four:1,n:"Pizza sur tortilla au thon",t:15,i:{tortilla:124,tomates:120,mozza:80,thon:130,poivron:60},pl:"origan, ail",
  s:["Préchauffe le four à 220 °C.", "Étale les tomates bien égouttées sur les tortillas avec l'ail et l'origan.", "Ajoute le thon, le poivron et la mozzarella.", "Enfourne 8 à 10 minutes."]},
 {id:"d-pizzapoulet",m:"d",four:1,n:"Pizza sur tortilla au poulet et champignons",t:20,i:{tortilla:124,tomates:120,mozza:70,poulet:100,champi:80},pl:"origan, ail",
  s:["Préchauffe le four à 220 °C.", "Fais dorer le poulet en petits dés avec les champignons, 8 minutes.", "Garnis les tortillas de tomates, de poulet, de champignons et de mozzarella.", "Enfourne 8 à 10 minutes."]},
 {id:"d-galettecomplete",m:"d",nb:1,n:"Galettes complètes de sarrasin",t:15,i:{sarrasin:110,jambon:80,oeuf:2,emmental:35,epinards:80},pl:"poivre",
  s:["Fais fondre les épinards surgelés, 6 minutes.", "Pose une galette dans la poêle, casse un œuf au centre et ajoute l'emmental, le jambon et les épinards.", "Replie les bords et cuis 5 minutes.", "Recommence avec l'autre galette."]},
 {id:"d-galettesaumon",m:"d",n:"Galettes de sarrasin saumon et poireau",t:25,i:{sarrasin:110,saumon:120,poireau:200,creme:40},pl:"aneth, poivre, sel",
  s:["Fais fondre le poireau émincé avec un fond d'eau, 12 minutes.", "Ajoute le saumon en dés et cuis 5 minutes.", "Ajoute la crème et l'aneth.", "Garnis les galettes et réchauffe-les 2 minutes à la poêle."]},
 {id:"d-risotto",m:"d",n:"Riz crémeux au poulet et petits pois",t:30,i:{poulet:130,riz:75,ppois:100,parmesan:20,oignon:40,huile:5},pl:"bouillon, poivre",
  s:["Fais revenir l'oignon et le poulet en dés dans l'huile, 6 minutes.", "Ajoute le riz et couvre de bouillon.", "Laisse cuire en remuant et en ajoutant du bouillon, le temps indiqué sur le paquet de riz.", "Ajoute les petits pois 5 minutes avant la fin, puis le parmesan."]},
 {id:"d-risottochampi",m:"d",nb:1,n:"Riz crémeux aux champignons et œuf mollet",t:30,i:{riz:75,champi:180,oeuf:3,parmesan:25,oignon:40,huile:5},pl:"bouillon, poivre",
  s:["Fais dorer l'oignon et les champignons dans l'huile, 7 minutes.", "Ajoute le riz, couvre de bouillon et cuis le temps indiqué sur le paquet, en remuant.", "Cuis les œufs 6 minutes à l'eau, puis écale-les.", "Ajoute le parmesan au riz et pose les œufs dessus."]},
 {id:"d-cabillaudpuree",m:"d",n:"Cabillaud, purée de carottes et lentilles",t:30,i:{cabillaud:160,carotte:200,pdt:120,lentilles:50,huile:8},pl:"cumin, sel",
  s:["Cuis les lentilles à l'eau, 25 minutes.", "Cuis les carottes et les pommes de terre 15 minutes, puis écrase-les avec la moitié de l'huile et le cumin.", "Cuis le cabillaud à la poêle, 4 minutes par face.", "Sers le tout ensemble."]},
 {id:"d-cabillaudchorizo",m:"d",n:"Cabillaud, haricots blancs et tomate",t:25,i:{cabillaud:150,hblancs:180,tomates:200,oignon:40,pain:40,huile:8},pl:"paprika fumé, ail, sel",
  s:["Fais revenir l'oignon et l'ail dans l'huile, 4 minutes.", "Ajoute les tomates, les haricots rincés et le paprika, 8 minutes.", "Pose le cabillaud dessus, couvre et cuis 8 minutes.", "Sers avec le pain."]},
 {id:"d-fishchips",m:"d",four:1,n:"Poisson pané à l'avoine et pommes de terre au four",t:35,i:{colin:180,avoine:35,oeuf:1,pdt:250,ppois:100,huile:10},pl:"citron en bouteille, sel",
  s:["Coupe les pommes de terre en quartiers, ajoute l'huile et enfourne 30 minutes à 210 °C.", "Trempe le colin décongelé dans l'œuf battu, puis dans les flocons mixés.", "Pose-le sur la plaque pour les 15 dernières minutes.", "Cuis les petits pois 5 minutes à l'eau et sers."]},
 {id:"d-parmentierpoisson",m:"d",four:1,n:"Parmentier de colin et brocoli",t:35,i:{colin:180,pdt:250,brocoli:150,lait:50,emmental:20},pl:"muscade, sel",
  s:["Cuis les pommes de terre 18 minutes à l'eau, puis écrase-les avec le lait.", "Cuis le colin et le brocoli à la vapeur ou à l'eau, 10 minutes. Émiette et égoutte.", "Mets-les dans un plat, couvre de purée et d'emmental.", "Enfourne 12 minutes à 210 °C."]},
 {id:"d-saumonquinoa",m:"d",n:"Bol de quinoa, saumon et avocat",t:25,i:{saumon:110,quinoa:65,avocat:.5,carotte:80,ppois:80},pl:"sauce soja, citron en bouteille",
  s:["Rince le quinoa et cuis-le selon le paquet.", "Cuis les petits pois 5 minutes à l'eau.", "Cuis le saumon à la poêle, 4 minutes par face.", "Assemble avec la carotte râpée et l'avocat, puis assaisonne."]},
 {id:"d-saumonlentcorail",m:"d",n:"Saumon, lentilles corail et épinards au coco",t:25,i:{saumon:100,corail:65,epinards:120,coco:60,tomates:100,oignon:40},pl:"curry, sel",
  s:["Fais revenir l'oignon et le curry avec un fond d'eau, 3 minutes.", "Ajoute les lentilles, les tomates et le lait de coco. Couvre d'eau, 1 cm au-dessus, et cuis 12 minutes.", "Ajoute les épinards surgelés et le saumon en dés.", "Couvre et cuis 7 minutes."]},
 {id:"d-sardinestoast",m:"d",n:"Tartines de sardines et salade de haricots blancs",t:10,i:{sardine:95,pain:80,hblancs:150,poivron:80,citron:.5,huile:5},pl:"persil, poivre",
  s:["Rince les haricots et mélange-les avec le poivron en dés, l'huile et le citron.", "Fais griller le pain.", "Écrase les sardines dessus et poivre.", "Sers avec la salade."]},
 {id:"d-maqpates",m:"d",n:"Pâtes au maquereau et poireau",t:25,i:{maquereau:125,pates:80,poireau:180,creme:40},pl:"moutarde, poivre",
  s:["Fais fondre le poireau émincé avec un fond d'eau, 12 minutes.", "Cuis les pâtes selon le paquet.", "Ajoute la crème, la moutarde et le maquereau émietté au poireau, 2 minutes.", "Mélange avec les pâtes."]},
 {id:"d-crevettesriz",m:"d",n:"Riz sauté aux crevettes et ananas",t:25,i:{crevettes:150,riz:75,ananas:120,poivron:100,oeuf:1,huile:10},pl:"sauce soja, curry",
  s:["Cuis le riz selon le paquet.", "Fais sauter le poivron dans l'huile, 6 minutes.", "Pousse-le, verse l'œuf battu et remue 1 minute.", "Ajoute les crevettes, l'ananas, le riz et la sauce soja, 4 minutes."]},
 {id:"d-crevettestacos",m:"d",n:"Tacos de crevettes, maïs et avocat",t:20,i:{crevettes:150,tortilla:124,avocat:.5,mais:80,chou:80,skyr:60},pl:"paprika, citron en bouteille, sel",
  s:["Mélange le chou râpé avec le skyr et un peu de citron.", "Fais sauter les crevettes avec le paprika, 3 minutes.", "Réchauffe les tortillas.", "Garnis avec le chou, le maïs, l'avocat et les crevettes."]},
 {id:"d-porccaramel",m:"d",n:"Porc au miel et au gingembre",t:25,i:{porc:150,riz:75,carotte:100,brocoli:150,miel:12,huile:8},pl:"sauce soja, gingembre, ail",
  s:["Lance la cuisson du riz selon le paquet.", "Saisis le porc en lanières dans l'huile, 7 minutes.", "Cuis les carottes et le brocoli 7 minutes à la vapeur ou à l'eau.", "Ajoute au porc le miel, la sauce soja et le gingembre, laisse caraméliser 2 minutes, puis mélange."]},
 {id:"d-porcchou",m:"d",n:"Porc braisé au chou et pommes de terre",t:30,i:{porc:150,chou:200,pdt:250,oignon:50,huile:10},pl:"cumin, moutarde, sel",
  s:["Fais dorer le porc en dés et l'oignon dans l'huile, 6 minutes.", "Ajoute le chou émincé et les pommes de terre en petits dés.", "Verse un verre d'eau, ajoute le cumin et couvre 20 minutes.", "Termine avec une cuillère de moutarde."]},
 {id:"d-porccurry",m:"d",n:"Porc à l'ananas et riz",t:25,i:{porc:145,ananas:150,poivron:120,riz:70,oignon:40,huile:8},pl:"sauce soja, vinaigre",
  s:["Lance la cuisson du riz selon le paquet.", "Saisis le porc en dés dans l'huile, 7 minutes.", "Ajoute le poivron et l'oignon, 7 minutes.", "Ajoute l'ananas, la sauce soja et un filet de vinaigre, 3 minutes."]},
 {id:"d-saucisselent",m:"d",n:"Saucisses de volaille aux lentilles",t:30,i:{saucisse:120,lentilles:75,carotte:120,oignon:50},pl:"laurier, moutarde, thym",
  s:["Fais dorer les saucisses 6 minutes, puis réserve-les.", "Dans la même cocotte, fais revenir l'oignon et la carotte en dés.", "Ajoute les lentilles et le laurier, puis couvre d'eau, 2 cm au-dessus. Cuis 25 minutes.", "Remets les saucisses 5 minutes et ajoute la moutarde."]},
 {id:"d-saucissepuree",m:"d",n:"Saucisses de volaille, purée et haricots verts",t:30,i:{saucisse:150,pdt:300,hverts:200,lait:60,skyr:80},pl:"muscade, sel",
  s:["Cuis les pommes de terre 18 minutes à l'eau salée, puis écrase-les avec le lait.", "Cuis les haricots verts 8 minutes à l'eau.", "Fais dorer les saucisses 12 minutes à feu moyen.", "Sers avec le skyr en dessert."]},
 {id:"d-pouletcitron",m:"d",n:"Poulet au citron, semoule et courgettes",t:25,i:{poulet:145,semoule:65,courgette:200,citron:.5,huile:10},pl:"thym, ail, sel",
  s:["Fais dorer le poulet en morceaux dans l'huile avec l'ail, 6 minutes.", "Ajoute les courgettes en rondelles et le thym, 8 minutes.", "Ajoute le jus de citron et un fond d'eau, 2 minutes.", "Couvre la semoule d'eau bouillante 5 minutes et sers."]},
 {id:"d-pouletcacahuete",m:"d",n:"Poulet sauce cacahuète et riz",t:25,i:{poulet:130,cacahuete:20,coco:50,riz:70,brocoli:180},pl:"sauce soja, ail, piment",
  s:["Lance la cuisson du riz selon le paquet.", "Fais dorer le poulet en dés avec l'ail, 7 minutes.", "Cuis le brocoli 6 minutes à l'eau.", "Mélange le beurre de cacahuète, le lait de coco et la sauce soja. Verse sur le poulet et laisse épaissir 3 minutes."]},
 {id:"d-pouletnouilles",m:"d",n:"Nouilles sautées au poulet",t:20,i:{poulet:130,nouilles:75,carotte:80,poivron:100,chou:80,huile:8},pl:"sauce soja, ail, gingembre",
  s:["Cuis les nouilles selon le paquet.", "Saisis le poulet en lanières dans l'huile, 6 minutes.", "Ajoute les légumes émincés, 7 minutes.", "Ajoute les nouilles et la sauce soja, 2 minutes."]},
 {id:"d-pouletgnocchi",m:"d",n:"Gnocchis au poulet et poireau",t:25,i:{poulet:140,gnocchi:200,poireau:180,creme:40},pl:"moutarde, thym, sel",
  s:["Fais fondre le poireau avec un fond d'eau, 10 minutes.", "Fais dorer le poulet en dés à part, 8 minutes.", "Cuis les gnocchis selon le paquet.", "Mélange le tout avec la crème et la moutarde."]},
 {id:"d-poulettomatefour",m:"d",four:1,n:"Poulet mozzarella au four et pâtes",t:30,i:{poulet:120,mozza:50,tomates:200,pates:70,courgette:120},pl:"origan, ail, sel",
  s:["Préchauffe le four à 210 °C.", "Mets le poulet et la courgette en rondelles dans un plat et couvre avec les tomates.", "Ajoute la mozzarella et enfourne 22 minutes.", "Cuis les pâtes et sers avec la sauce."]},
 {id:"d-pouletquinoa",m:"d",n:"Bol de poulet, quinoa et patate douce",t:30,i:{poulet:120,quinoa:55,patate:200,epinards:80,huile:8},pl:"paprika, cumin, sel",
  s:["Cuis le quinoa selon le paquet.", "Fais dorer la patate douce en petits dés dans l'huile, 15 minutes à couvert.", "Saisis le poulet en lanières avec les épices, 8 minutes.", "Réchauffe les épinards et assemble le bol."]},
 {id:"d-pouletaubergine",m:"d",n:"Poulet, aubergine et boulgour",t:30,i:{poulet:140,aubergine:250,tomates:150,boulgour:65,huile:12},pl:"cumin, ail, sel",
  s:["Cuis le boulgour selon le paquet.", "Fais dorer l'aubergine en dés dans l'huile, 10 minutes.", "Ajoute le poulet en morceaux, 6 minutes.", "Ajoute les tomates et les épices, puis laisse mijoter 10 minutes."]},
 {id:"d-dindecurrychou",m:"d",n:"Curry de dinde et chou-fleur",t:30,i:{dinde:130,choufleur:250,coco:80,riz:65,oignon:40,huile:5},pl:"curry, ail, sel",
  s:["Lance la cuisson du riz selon le paquet.", "Fais dorer l'oignon et la dinde en dés dans l'huile avec le curry, 6 minutes.", "Ajoute le chou-fleur en petits bouquets, le lait de coco et un demi-verre d'eau.", "Couvre et cuis 15 minutes."]},
 {id:"d-dindequinoa",m:"d",n:"Dinde au paprika, quinoa et poivrons",t:25,i:{dinde:135,quinoa:60,poivron:180,oignon:50,skyr:50,huile:8},pl:"paprika, ail, sel",
  s:["Cuis le quinoa selon le paquet.", "Fais fondre l'oignon et le poivron dans l'huile, 8 minutes.", "Ajoute la dinde en lanières et le paprika, 7 minutes.", "Hors du feu, ajoute le skyr et mélange."]},
 {id:"d-dindeescalope",m:"d",n:"Escalope de dinde panée et ratatouille",t:30,i:{dinde:135,avoine:30,oeuf:1,aubergine:120,courgette:120,tomates:150,huile:12},pl:"herbes de Provence, sel",
  s:["Fais revenir l'aubergine et la courgette en dés dans la moitié de l'huile, 8 minutes.", "Ajoute les tomates et les herbes, puis couvre 15 minutes.", "Trempe la dinde dans l'œuf battu, puis dans les flocons mixés.", "Dore-la dans le reste d'huile, 4 minutes par face."]},
 {id:"d-dindewrap",m:"d",n:"Wraps de dinde et avocat",t:15,i:{dinde:130,tortilla:124,avocat:.5,carotte:60,mais:50,skyr:40},pl:"moutarde, paprika, sel",
  s:["Saisis la dinde en lanières avec le paprika, 7 minutes.", "Mélange le skyr et la moutarde.", "Garnis les tortillas avec la sauce, la carotte râpée, le maïs, l'avocat et la dinde.", "Roule et fais dorer 1 minute."]},
 {id:"d-moussaka",m:"d",four:1,n:"Aubergines gratinées au bœuf",t:40,i:{boeuf:130,aubergine:300,tomates:200,oignon:50,mozza:50,pain:50,huile:10},pl:"cannelle, origan, sel",
  s:["Coupe l'aubergine en tranches, badigeonne-les d'huile et enfourne 15 minutes à 210 °C.", "Fais dorer le bœuf et l'oignon, puis ajoute les tomates et les épices, 10 minutes.", "Alterne les aubergines et la sauce dans un plat, puis couvre de mozzarella.", "Enfourne 12 minutes et sers avec le pain."]},
 {id:"d-boeufcarottes",m:"d",n:"Bœuf haché aux carottes et pommes de terre",t:30,i:{boeuf:140,carotte:200,pdt:250,oignon:50,huile:5},pl:"thym, laurier, sel",
  s:["Fais dorer l'oignon et le bœuf dans l'huile, 6 minutes.", "Ajoute les carottes en fines rondelles et les pommes de terre en petits dés.", "Verse un verre d'eau avec le thym et le laurier.", "Couvre et cuis 20 minutes."]},
 {id:"d-boeufnouilles",m:"d",n:"Nouilles au bœuf et champignons",t:20,i:{boeuf:135,nouilles:75,champi:120,carotte:80},pl:"sauce soja, gingembre, ail",
  s:["Cuis les nouilles selon le paquet.", "Fais dorer le bœuf en l'émiettant, 5 minutes.", "Ajoute les champignons, la carotte râpée et l'ail, 6 minutes.", "Ajoute les nouilles et la sauce soja, 2 minutes."]},
 {id:"d-courgefarcie",m:"d",four:1,n:"Courge butternut farcie au bœuf et quinoa",t:50,i:{boeuf:110,butternut:350,quinoa:50,feta:30,oignon:40,huile:8},pl:"cumin, sel",
  s:["Coupe la courge en deux et enfourne-la 35 minutes à 200 °C avec la moitié de l'huile.", "Cuis le quinoa selon le paquet.", "Fais dorer l'oignon et le bœuf avec le cumin, 7 minutes.", "Mélange avec le quinoa, garnis la courge, ajoute la feta et enfourne 8 minutes."]},
 {id:"d-tacosboeuf",m:"d",n:"Tacos de bœuf et maïs",t:20,i:{boeuf:110,tortilla:124,mais:80,tomates:80,avocat:.5,oignon:40},pl:"cumin, paprika, sel",
  s:["Fais dorer l'oignon et le bœuf avec les épices, 7 minutes.", "Ajoute les tomates égouttées et le maïs, 4 minutes.", "Réchauffe les tortillas.", "Garnis avec la viande et l'avocat en dés."]},
 {id:"d-jambonendive",m:"d",four:1,n:"Gratin de poireaux au jambon",t:35,i:{poireau:300,jambon:100,creme:50,emmental:30,pdt:250},pl:"muscade, poivre",
  s:["Cuis les pommes de terre en rondelles et les poireaux en tronçons, 15 minutes à l'eau.", "Égoutte bien, puis enroule les poireaux dans le jambon.", "Dispose le tout dans un plat avec la crème et l'emmental.", "Enfourne 15 minutes à 210 °C."]},
 {id:"d-coquillettes",m:"d",n:"Coquillettes jambon, fromage et petits pois",t:15,i:{pates:85,jambon:80,emmental:25,ppois:120,skyr:60},pl:"poivre, muscade",
  s:["Cuis les pâtes selon le paquet. Ajoute les petits pois 5 minutes avant la fin.", "Égoutte et garde un peu d'eau de cuisson.", "Ajoute le jambon en dés, l'emmental et un peu d'eau de cuisson.", "Sers avec le skyr en dessert."]},
 {id:"d-choufleurgratin",m:"d",four:1,n:"Gratin de chou-fleur, jambon et pommes de terre",t:35,i:{choufleur:250,pdt:200,jambon:80,creme:50,emmental:35},pl:"muscade, sel",
  s:["Cuis le chou-fleur et les pommes de terre en dés, 12 minutes à l'eau.", "Égoutte et mélange avec le jambon, la crème et la muscade.", "Couvre d'emmental.", "Enfourne 15 minutes à 210 °C."]},
 {id:"d-lentbolo",m:"d",n:"Bolognaise de lentilles corail",t:25,i:{pates:80,corail:65,tomates:250,carotte:100,oignon:50,parmesan:15,huile:8},pl:"origan, ail, sel",
  s:["Fais revenir l'oignon et la carotte râpée dans l'huile, 5 minutes.", "Ajoute les lentilles, les tomates et un verre d'eau.", "Laisse mijoter 15 minutes en remuant.", "Cuis les pâtes, mélange et ajoute le parmesan."]},
 {id:"d-lentriz",m:"d",n:"Riz aux lentilles et oignons dorés",t:30,i:{lentilles:75,riz:55,oignon:120,skyr:120,oeuf:1,huile:12},pl:"cumin, sel",
  s:["Cuis les lentilles à l'eau 25 minutes et le riz selon le paquet.", "Fais dorer l'oignon émincé dans l'huile avec le cumin, 12 minutes.", "Cuis l'œuf 10 minutes à l'eau.", "Mélange le riz, les lentilles et l'oignon. Sers avec l'œuf et le skyr."]},
 {id:"d-poischoufleur",m:"d",four:1,n:"Pois chiches et chou-fleur rôtis, sauce skyr",t:35,i:{pois:200,choufleur:250,semoule:50,skyr:120,feta:40,huile:12},pl:"cumin, paprika, citron en bouteille",
  s:["Préchauffe le four à 210 °C.", "Mélange le chou-fleur en bouquets, les pois chiches, l'huile et les épices.", "Enfourne 25 minutes.", "Prépare la semoule et sers avec le skyr citronné et la feta."]},
 {id:"d-aubfeta",m:"d",four:1,n:"Aubergine, pois chiches et feta au four",t:40,i:{aubergine:300,pois:180,tomates:200,feta:60,skyr:80,pain:50,huile:10},pl:"origan, ail, sel",
  s:["Coupe l'aubergine en dés, ajoute l'huile et enfourne 20 minutes à 210 °C.", "Ajoute les pois chiches, les tomates et l'ail.", "Émiette la feta dessus et enfourne encore 12 minutes.", "Sers avec le pain et le skyr."]},
 {id:"d-ricottapates",m:"d",n:"Pâtes ricotta, épinards et petits pois",t:20,i:{pates:85,ricotta:120,epinards:120,ppois:120,parmesan:20},pl:"muscade, poivre",
  s:["Cuis les pâtes selon le paquet. Ajoute les petits pois 5 minutes avant la fin.", "Réchauffe les épinards surgelés, 7 minutes.", "Ajoute la ricotta et un peu d'eau de cuisson.", "Mélange avec les pâtes et le parmesan."]},
 {id:"d-tofucoco",m:"d",n:"Curry de tofu, patate douce et pois chiches",t:30,i:{tofu:130,patate:200,pois:100,coco:70,epinards:80,riz:40,huile:5},pl:"curry, ail, sel",
  s:["Lance la cuisson du riz selon le paquet.", "Fais dorer le tofu en dés dans l'huile, 8 minutes, puis réserve-le.", "Cuis la patate douce avec le curry, le lait de coco et un verre d'eau, 12 minutes.", "Ajoute les pois chiches, les épinards et le tofu, 6 minutes."]},
 {id:"d-frittata",m:"d",nb:1,n:"Frittata de courgettes et feta",t:25,i:{oeuf:4,courgette:200,feta:40,pain:80,oignon:40,huile:8},pl:"menthe, poivre",
  s:["Fais dorer l'oignon et la courgette en rondelles dans l'huile, 8 minutes.", "Verse les œufs battus et émiette la feta.", "Couvre et cuis 8 minutes à feu doux.", "Sers avec le pain."]},
 // Soirs pressés : 10 minutes au plus.
 {"id": "d-v-omelette", "m": "d", "n": "Omelette jambon, fromage et maïs", "t": 8, "i": {"oeuf": 3, "jambon": 45, "emmental": 20, "mais": 80, "pain": 80, "huile": 5}, "pl": "sel, poivre", "nb": 1, "s": ["Bats les œufs avec du poivre. Coupe le jambon en lanières et égoutte le maïs.", "Chauffe l'huile à feu moyen dans une poêle, puis verse les œufs.", "Ajoute le jambon, le maïs et le fromage. Laisse cuire 4 minutes, jusqu'à ce que les œufs soient bien pris.", "Plie l'omelette et sers-la avec le pain."]},
 {"id": "d-v-wrapthon", "m": "d", "n": "Wraps au thon, maïs et carotte", "t": 8, "i": {"tortilla": 124, "thon": 130, "mais": 80, "carotte": 80, "fblanc": 60}, "pl": "moutarde, sel, poivre", "nb": 1, "s": ["Égoutte le thon et le maïs, puis râpe la carotte.", "Mélange-les avec le fromage blanc, un peu de moutarde et du poivre.", "Réchauffe les galettes 1 minute à la poêle.", "Garnis-les et roule-les bien serré."]},
 {"id": "d-v-couscousfeta", "m": "d", "n": "Semoule minute, pois chiches et feta", "t": 10, "i": {"semoule": 80, "pois": 132, "feta": 60, "poivron": 100, "huile": 8}, "pl": "cumin, sel, poivre", "nb": 1, "s": ["Verse la même quantité d'eau bouillante que de semoule dessus. Couvre 5 minutes.", "Coupe le poivron en petits dés et rince les pois chiches.", "Fais-les sauter dans l'huile avec le cumin 4 minutes à feu vif.", "Égrène la semoule, mélange le tout et émiette la feta."]},
 {"id": "d-v-croque", "m": "d", "n": "Croque jambon-fromage à la poêle et carottes râpées", "t": 10, "i": {"pain": 110, "jambon": 85, "emmental": 40, "carotte": 120, "huile": 5}, "pl": "moutarde, vinaigre, poivre", "nb": 1, "s": ["Tartine le pain d'un peu de moutarde. Ajoute le jambon et le fromage, puis referme.", "Fais dorer à la poêle à feu moyen 3 minutes par face, avec un couvercle pour que le fromage fonde.", "Râpe les carottes et assaisonne-les avec l'huile et un peu de vinaigre."]},
 {"id": "d-v-quesarapide", "m": "d", "n": "Quesadillas express haricots rouges et maïs", "t": 10, "i": {"tortilla": 124, "rouges": 125, "emmental": 45, "mais": 60}, "pl": "cumin ou paprika", "nb": 1, "s": ["Rince les haricots, écrase-les à la fourchette avec les épices.", "Étale-les sur une galette avec le maïs et le fromage. Couvre avec l'autre galette.", "Fais dorer à la poêle à feu moyen 3 minutes par face.", "Coupe en quatre et sers aussitôt."]},
 {"id": "d-v-nouillesoeuf", "m": "d", "n": "Nouilles sautées aux œufs et petits pois", "t": 10, "i": {"nouilles": 80, "oeuf": 2, "ppois": 120, "oignon": 40, "huile": 8}, "pl": "sauce soja", "nb": 1, "s": ["Fais cuire les nouilles et les petits pois ensemble 4 minutes dans l'eau bouillante, puis égoutte.", "Fais revenir l'oignon émincé dans l'huile 2 minutes à feu vif.", "Verse les œufs battus et remue 2 minutes, jusqu'à ce qu'ils soient bien pris.", "Ajoute les nouilles, les petits pois et un peu de sauce soja. Mélange 1 minute."]},
 {"id": "d-v-knacks", "m": "d", "n": "Knacks de poulet, semoule et petits pois", "t": 10, "i": {"saucisse": 105, "semoule": 80, "ppois": 150, "huile": 5}, "pl": "moutarde, sel", "nb": 1, "s": ["Plonge les petits pois dans l'eau bouillante 5 minutes.", "Verse la même quantité d'eau bouillante que de semoule dessus. Couvre 5 minutes, puis ajoute l'huile.", "Fais dorer les saucisses à la poêle 5 minutes, en les retournant, jusqu'à ce qu'elles soient bien chaudes.", "Sers avec un peu de moutarde."]},
 {"id": "d-v-semoulesardine", "m": "d", "n": "Semoule froide aux sardines et carottes", "t": 10, "i": {"semoule": 80, "sardine": 95, "carotte": 100, "citron": 0.5}, "pl": "cumin, sel, poivre", "nb": 1, "s": ["Verse la même quantité d'eau bouillante que de semoule dessus. Couvre 5 minutes.", "Râpe la carotte et égoutte les sardines.", "Égrène la semoule, puis mélange-la avec la carotte, le jus de citron et le cumin.", "Pose les sardines dessus."]},
 {"id": "d-v-crevrapide", "m": "d", "n": "Nouilles minute aux crevettes et brocoli", "t": 10, "i": {"nouilles": 80, "crevettes": 140, "brocoli": 150, "huile": 8}, "pl": "sauce soja, ail", "nb": 1, "s": ["Fais cuire les nouilles et le brocoli ensemble 5 minutes dans l'eau bouillante, puis égoutte.", "Fais sauter les crevettes surgelées dans l'huile 4 minutes à feu vif, jusqu'à ce qu'elles soient bien chaudes.", "Ajoute les nouilles, le brocoli et un peu de sauce soja. Mélange 1 minute."]},
 {"id": "d-v-quinoamaq", "m": "d", "n": "Quinoa express au maquereau et maïs", "t": 10, "i": {"quinoa": 80, "maquereau": 98, "mais": 80, "poivron": 80, "huile": 5}, "pl": "vinaigre, poivre", "nb": 1, "s": ["Fais cuire le quinoa 5 minutes, ou le temps écrit sur le paquet, puis égoutte.", "Coupe le poivron en petits dés. Égoutte le maïs et le maquereau.", "Mélange le tout avec l'huile et un peu de vinaigre."]},
 {"id": "d-v-gnocchijambon", "m": "d", "n": "Gnocchis poêlés, jambon et épinards", "t": 10, "i": {"gnocchi": 250, "jambon": 85, "epinards": 150, "emmental": 15, "huile": 8}, "pl": "poivre, muscade", "nb": 1, "s": ["Fais dorer les gnocchis dans l'huile 6 minutes à feu moyen-vif.", "Pendant ce temps, réchauffe les épinards 5 minutes au micro-ondes, puis égoutte-les.", "Ajoute les épinards et le jambon en lanières. Mélange 2 minutes.", "Parsème de fromage et sers."]},
 // Ajoutées le 29 décembre 2026.
 {nv:1,id:"b-painomelette",m:"b",nb:1,n:"Pain doré salé au fromage",t:10,i:{oeuf:2,pain:80,lait:60,emmental:20,huile:5},pl:"poivre, ciboulette",
  s:["Bats les œufs avec le lait et du poivre.","Trempe les tranches de pain des deux côtés.","Fais-les dorer dans l'huile 3 minutes par face, jusqu'à ce que l'œuf soit pris.","Parsème de fromage et couvre 1 minute pour qu'il fonde."]},
 {nv:1,id:"b-tomateoeufs",m:"b",nb:1,n:"Œufs cuits dans la tomate et tartines",t:12,i:{oeuf:2,tomates:200,pain:80,huile:5},pl:"paprika, sel",
  s:["Fais réduire les tomates avec l'huile et le paprika, 5 minutes.","Creuse deux trous et casse les œufs dedans.","Couvre et cuis 5 minutes à feu doux.","Sers avec le pain grillé."]},
 {nv:1,id:"b-crepes",m:"b",n:"Crêpes d'avoine au miel",t:15,i:{oeuf:2,avoine:60,lait:150,miel:10,skyr:100,huile:5},pl:"cannelle",
  s:["Mixe l'avoine en farine, puis ajoute les œufs et le lait.","Laisse reposer la pâte 3 minutes.","Cuis des crêpes fines dans un peu d'huile, 1 à 2 minutes par face.","Sers avec le miel et le skyr."]},
 {nv:1,id:"b-pancakecottage",m:"b",n:"Pancakes au cottage cheese et fruits rouges",t:15,i:{oeuf:2,avoine:50,cottage:60,rouge:60,huile:5},pl:"levure",
  s:["Mixe les œufs, l'avoine, le cottage cheese et une pincée de levure.","Cuis de petits pancakes dans l'huile, 2 minutes par face.","Réchauffe les fruits rouges 1 minute et verse-les dessus."]},
 {nv:1,id:"b-poelee",m:"b",nb:1,n:"Pommes de terre poêlées et œufs au plat",t:20,i:{pdt:250,oeuf:2,poivron:60,oignon:30,huile:10},pl:"paprika, sel",
  s:["Coupe les pommes de terre en petits dés et cuis-les 6 minutes au micro-ondes avec un fond d'eau.","Fais-les dorer dans l'huile avec l'oignon et le poivron, 8 minutes.","Cuis les œufs à côté dans la poêle, 3 à 4 minutes.","Assaisonne de paprika."]},
 {nv:1,id:"b-torrijas",m:"b",n:"Pain perdu au miel et à la cannelle",t:10,i:{pain:90,oeuf:1,lait:120,miel:12,skyr:150,huile:5},pl:"cannelle",
  s:["Bats l'œuf avec le lait et la cannelle.","Trempe bien le pain dedans.","Fais dorer dans l'huile 3 minutes par face.","Arrose de miel et sers avec le skyr."]},
 {nv:1,id:"b-bananepoele",m:"b",n:"Galettes banane et œufs",t:10,i:{banane:1,oeuf:2,avoine:35,skyr:120,huile:5},pl:"cannelle",
  s:["Écrase la banane, puis mélange avec les œufs, l'avoine et la cannelle.","Verse de petites galettes dans la poêle huilée.","Cuis 2 minutes par face à feu moyen.","Sers avec le skyr."]},
 {nv:1,id:"b-rizlait",m:"b",n:"Riz au lait à la cannelle",t:35,i:{riz:60,lait:350,miel:10,skyr:120},pl:"cannelle",
  s:["Cuis le riz 10 minutes à l'eau, puis égoutte-le.","Ajoute le lait et la cannelle, puis laisse cuire 20 minutes à feu doux en remuant.","Ajoute le miel.","Sers tiède ou froid avec le skyr. Se prépare la veille."]},
 {nv:1,id:"b-crumble",m:"b",four:1,n:"Crumble d'avoine, pomme et fruits rouges",t:30,i:{avoine:55,pomme:1,rouge:60,miel:10,amandes:10,skyr:170,huile:5},pl:"cannelle",
  s:["Coupe la pomme en dés et mets-la dans un plat avec les fruits rouges.","Mélange l'avoine, les amandes, le miel, l'huile et la cannelle, puis couvre les fruits.","Enfourne 22 minutes à 190 °C.","Sers avec le skyr. Se prépare la veille."]},
 {nv:1,id:"b-muffinrouge",m:"b",four:1,n:"Muffins d'avoine aux fruits rouges",t:30,i:{avoine:65,oeuf:2,fblanc:100,rouge:50,miel:12},pl:"levure",
  s:["Mixe l'avoine en farine.","Mélange avec les œufs, le fromage blanc, le miel et une cuillère à café de levure.","Ajoute les fruits rouges et remplis trois moules.","Enfourne 20 minutes à 180 °C."]},
 {nv:1,id:"b-gateaupomme",m:"b",four:1,n:"Gâteau d'avoine à la pomme",t:35,i:{avoine:60,pomme:1,oeuf:2,fblanc:120,miel:12},pl:"cannelle, levure",
  s:["Mixe l'avoine en farine et coupe la pomme en dés.","Mélange tout avec une cuillère à café de levure et la cannelle.","Verse dans un petit plat.","Enfourne 28 minutes à 180 °C. Se mange froid le lendemain."]},
 {nv:1,id:"b-mousse",m:"b",n:"Mousse de skyr aux fruits rouges",t:5,i:{skyr:250,rouge:80,miel:10,avoine:50},pl:"rien",
  s:["Mixe le skyr, les fruits rouges encore surgelés et le miel.","Fais dorer l'avoine 3 minutes à la poêle, sans matière grasse.","Verse la mousse dans un verre et ajoute l'avoine dessus."]},
 {nv:1,id:"b-compotee",m:"b",n:"Fromage blanc et compotée de fruits rouges",t:10,i:{fblanc:250,rouge:80,miel:10,avoine:40,noix:12},pl:"rien",
  s:["Chauffe les fruits rouges avec le miel, 5 minutes à feu doux.","Laisse tiédir un peu.","Alterne la compotée, le fromage blanc et l'avoine dans un verre.","Ajoute les noix."]},
 {nv:1,id:"b-roule",m:"b",n:"Roulés banane et cacahuète",t:5,i:{tortilla:62,banane:1,cacahuete:20,skyr:170},pl:"cannelle",
  s:["Tartine la tortilla de beurre de cacahuète.","Pose la banane dessus et roule.","Fais dorer 2 minutes à la poêle.","Coupe en deux et sers avec le skyr."]},
 {nv:1,id:"b-mimosa",m:"b",nb:1,n:"Œufs mimosa au fromage blanc et pain",t:15,i:{oeuf:2,fblanc:60,pain:80,orange:1},pl:"moutarde, ciboulette, sel",
  s:["Cuis les œufs 10 minutes à l'eau, puis passe-les sous l'eau froide.","Coupe-les en deux et mélange les jaunes avec le fromage blanc et la moutarde.","Remplis les blancs avec cette crème.","Sers avec le pain grillé et l'orange."]},
 {nv:1,id:"b-tartinetomate",m:"b",n:"Tartines à la tomate et au jambon",t:7,i:{pain:90,tomates:80,jambon:55,huile:5,fblanc:120},pl:"ail, poivre",
  s:["Grille le pain et frotte-le avec un peu d'ail.","Égoutte la tomate et étale-la sur le pain avec l'huile.","Pose le jambon dessus.","Sers avec le fromage blanc."]},
 {nv:1,id:"b-lassi",m:"b",n:"Lassi mangue et banane",t:5,i:{skyr:220,mangue:70,banane:1,lait:120,avoine:35},pl:"rien",
  s:["Mets tous les ingrédients dans le mixeur.","Mixe 1 minute, jusqu'à ce que ce soit bien lisse.","Ajoute un peu d'eau si c'est trop épais."]},
 {nv:1,id:"b-gateauricotta",m:"b",four:1,n:"Gâteau de ricotta au citron",t:40,i:{ricotta:120,oeuf:2,avoine:40,miel:12,citron:0.5},pl:"rien",
  s:["Mixe l'avoine en farine.","Mélange avec la ricotta, les œufs, le miel, le zeste et le jus de citron.","Verse dans un petit moule.","Enfourne 30 minutes à 170 °C. Se mange froid le lendemain."]},
 {nv:1,id:"d-tacospoisson",m:"d",n:"Tacos de colin et chou croquant",t:20,i:{tortilla:124,colin:200,chou:120,skyr:80,citron:0.5,huile:8},pl:"paprika, cumin, sel",
  s:["Émince le chou très fin et mélange-le avec le citron et du sel.","Couvre le colin décongelé d'épices et cuis-le dans l'huile, 4 minutes par face.","Réchauffe les tortillas.","Garnis avec le chou, le poisson émietté et le skyr."]},
 {nv:1,id:"d-fajitaspois",m:"d",n:"Fajitas de pois chiches et poivron",t:20,i:{tortilla:124,pois:200,poivron:150,oignon:50,skyr:120,huile:8},pl:"paprika, cumin, sel",
  s:["Émince l'oignon et le poivron.","Fais-les sauter dans l'huile, 7 minutes à feu vif.","Ajoute les pois chiches et les épices, 5 minutes.","Garnis les tortillas chaudes avec la poêlée et le skyr."]},
 {nv:1,id:"d-bolmex",m:"d",nb:1,n:"Riz sauté aux haricots rouges et œufs au plat",t:25,i:{riz:75,rouges:125,oeuf:2,poivron:80,oignon:40,huile:8},pl:"cumin, sel",
  s:["Cuis le riz selon le paquet.","Fais dorer l'oignon et le poivron dans l'huile, 6 minutes.","Ajoute le cumin, les haricots rouges et le riz, 4 minutes.","Cuis les œufs au plat et pose-les dessus."]},
 {nv:1,id:"d-chilicourge",m:"d",n:"Chili de lentilles et butternut",t:35,i:{lentilles:80,butternut:200,tomates:250,oignon:50,mais:60,skyr:120,huile:8},pl:"cumin, paprika, sel",
  s:["Fais dorer l'oignon dans l'huile avec les épices, 4 minutes.","Ajoute les lentilles, la courge en dés, les tomates et deux verres d'eau.","Laisse mijoter 25 minutes et ajoute le maïs à la fin.","Sers avec le skyr."]},
 {nv:1,id:"d-boeufcacao",m:"d",n:"Bœuf épicé au chocolat noir et haricots rouges",t:30,i:{boeuf:110,rouges:125,tomates:200,riz:60,oignon:50,choco:5,huile:5},pl:"cumin, paprika, piment, sel",
  s:["Lance la cuisson du riz.","Fais dorer l'oignon et le bœuf dans l'huile, 7 minutes.","Ajoute les épices, les tomates et les haricots, puis laisse mijoter 15 minutes.","Fais fondre le chocolat dans la sauce et sers sur le riz."]},
 {nv:1,id:"d-soupemais",m:"d",n:"Soupe de maïs, pommes de terre et poulet",t:30,i:{mais:142,pdt:250,poulet:120,oignon:50,lait:150,huile:8},pl:"bouillon, paprika, poivre",
  s:["Fais dorer l'oignon et le poulet en petits dés dans l'huile, 7 minutes. Réserve le poulet.","Ajoute les pommes de terre en dés, le maïs et de l'eau à hauteur. Cuis 15 minutes.","Mixe la moitié de la soupe avec le lait.","Remets le poulet et chauffe 3 minutes."]},
 {nv:1,id:"d-quesapoulet",m:"d",n:"Quesadillas au poulet et aux épinards",t:20,i:{tortilla:124,poulet:120,epinards:120,emmental:30,oignon:30,huile:5},pl:"cumin, sel",
  s:["Fais dorer l'oignon et le poulet en petits morceaux dans l'huile, 8 minutes.","Ajoute les épinards et laisse l'eau s'évaporer, 5 minutes.","Garnis les tortillas avec le mélange et le fromage, puis plie-les.","Fais dorer 2 minutes par face et coupe en parts."]},
 {nv:1,id:"d-galetteshar",m:"d",n:"Galettes de haricots rouges et carottes",t:25,i:{rouges:190,carotte:120,avoine:50,oeuf:1,skyr:150,huile:10},pl:"cumin, paprika, sel",
  s:["Écrase les haricots à la fourchette.","Ajoute la moitié de la carotte râpée, l'avoine, l'œuf et les épices.","Forme des galettes et dore-les dans l'huile, 5 minutes par face.","Sers avec le reste de carotte râpée et le skyr."]},
 {nv:1,id:"d-saladecrev",m:"d",n:"Salade de crevettes, avocat et maïs",t:15,i:{crevettes:160,avocat:0.5,mais:100,riz:65,chou:80,citron:0.5,huile:5},pl:"paprika, sel",
  s:["Cuis le riz selon le paquet, puis rince-le à l'eau froide.","Fais sauter les crevettes surgelées dans l'huile avec le paprika, 5 minutes.","Émince le chou et coupe l'avocat.","Mélange tout avec le maïs et le citron."]},
 {nv:1,id:"d-wrapfeta",m:"d",n:"Galettes de maïs au fromage et poêlée de haricots rouges",t:25,i:{mais:140,oeuf:2,avoine:45,emmental:25,rouges:125,tomates:120,huile:10},pl:"cumin, sel",
  s:["Mixe le maïs avec les œufs et l'avoine, puis ajoute le fromage.","Cuis des petites galettes dans l'huile, 3 à 4 minutes par face.","Chauffe les haricots avec les tomates et le cumin, 8 minutes.","Sers ensemble."]},
 {nv:1,id:"d-cannelloni",m:"d",four:1,n:"Roulés ricotta-épinards gratinés",t:35,i:{tortilla:124,ricotta:150,epinards:200,tomates:200,emmental:25,oeuf:1},pl:"muscade, ail, sel",
  s:["Réchauffe les épinards et presse-les bien.","Mélange avec la ricotta, l'œuf et la muscade, puis roule dans les tortillas.","Pose les rouleaux dans un plat, couvre de tomate et d'emmental.","Enfourne 20 minutes à 200 °C."]},
 {nv:1,id:"d-alfredo",m:"d",n:"Pâtes crémeuses au poulet et parmesan",t:20,i:{pates:85,poulet:120,creme:50,parmesan:15,ppois:100,huile:5},pl:"ail, poivre",
  s:["Cuis les pâtes avec les petits pois. Garde un peu d'eau de cuisson.","Fais dorer le poulet en lanières dans l'huile, 8 minutes.","Ajoute l'ail, la crème et un peu d'eau de cuisson.","Mélange avec les pâtes et le parmesan."]},
 {nv:1,id:"d-crevpiment",m:"d",n:"Pâtes aux crevettes, tomate et piment",t:20,i:{pates:90,crevettes:150,tomates:200,oignon:40,huile:8},pl:"ail, piment, sel",
  s:["Fais dorer l'oignon et l'ail dans l'huile, 3 minutes.","Ajoute les tomates et le piment, puis laisse réduire 10 minutes.","Cuis les pâtes selon le paquet.","Ajoute les crevettes surgelées à la sauce, 5 minutes, puis les pâtes."]},
 {nv:1,id:"d-minestrone",m:"d",n:"Minestrone aux haricots blancs et parmesan",t:30,i:{hblancs:200,pates:50,carotte:100,poireau:80,tomates:200,parmesan:20,huile:8},pl:"bouillon, thym, ail",
  s:["Fais revenir la carotte et le poireau en petits dés dans l'huile, 6 minutes.","Ajoute les tomates, le thym et trois verres d'eau. Cuis 12 minutes.","Ajoute les pâtes et les haricots, 10 minutes.","Sers avec le parmesan."]},
 {nv:1,id:"d-patescourge",m:"d",n:"Pâtes à la butternut et à la ricotta",t:25,i:{pates:85,butternut:220,ricotta:125,parmesan:15,noix:10},pl:"muscade, ail, poivre",
  s:["Cuis la courge en dés dans l'eau bouillante, 12 minutes.","Mixe-la avec la ricotta, la muscade et un peu d'eau de cuisson.","Cuis les pâtes selon le paquet.","Mélange, puis ajoute le parmesan et les noix."]},
 {nv:1,id:"d-saladepates",m:"d",n:"Salade de pâtes, poulet et mozzarella",t:25,i:{pates:80,poulet:110,mozza:60,poivron:100,huile:8},pl:"vinaigre, origan, sel",
  s:["Cuis les pâtes et passe-les sous l'eau froide.","Fais bien cuire le poulet en dés dans un peu d'huile, 8 minutes.","Coupe le poivron et la mozzarella.","Mélange avec le reste d'huile, le vinaigre et l'origan."]},
 {nv:1,id:"d-margherita",m:"d",four:1,n:"Pizza sur tortilla façon margherita",t:15,i:{tortilla:124,tomates:150,mozza:125,skyr:150},pl:"origan, ail, sel",
  s:["Préchauffe le four à 220 °C.","Étale la tomate bien égouttée sur les tortillas avec l'ail et l'origan.","Ajoute la mozzarella en tranches et enfourne 9 minutes.","Sers avec le skyr en dessert."]},
 {nv:1,id:"d-patesaub",m:"d",n:"Pâtes à l'aubergine et à la ricotta",t:30,i:{pates:90,aubergine:200,tomates:200,ricotta:125,huile:12},pl:"ail, origan, sel",
  s:["Fais dorer l'aubergine en petits dés dans l'huile, 10 minutes.","Ajoute l'ail et les tomates, puis laisse mijoter 12 minutes.","Cuis les pâtes selon le paquet.","Mélange et pose la ricotta dessus."]},
 {nv:1,id:"d-patesboeufpoiv",m:"d",n:"Spaghettis au bœuf et poivrons fondants",t:25,i:{pates:85,boeuf:100,poivron:150,tomates:150,oignon:40,huile:5},pl:"ail, paprika, sel",
  s:["Fais fondre l'oignon et le poivron émincés dans l'huile, 8 minutes.","Ajoute le bœuf et fais-le bien dorer, 6 minutes.","Verse les tomates et le paprika, 8 minutes.","Cuis les pâtes et sers-les avec la sauce."]},
 {nv:1,id:"d-croqueital",m:"d",nb:1,n:"Croque jambon, tomate et mozzarella",t:10,i:{pain:120,jambon:65,mozza:60,tomates:60,carotte:100,huile:5},pl:"origan, vinaigre",
  s:["Égoutte bien la tomate et étale-la sur le pain avec l'origan.","Ajoute le jambon et la mozzarella, puis referme.","Fais dorer 3 minutes par face à la poêle, avec un couvercle.","Sers avec la carotte râpée, l'huile et le vinaigre."]},
 {nv:1,id:"d-aubmozza",m:"d",four:1,n:"Aubergines gratinées tomate et mozzarella",t:40,i:{aubergine:300,tomates:250,mozza:125,pain:80,parmesan:10,huile:12},pl:"ail, origan, sel",
  s:["Coupe l'aubergine en rondelles, huile-les et enfourne 18 minutes à 210 °C.","Alterne l'aubergine, la tomate aillée et la mozzarella dans un plat.","Ajoute le parmesan et enfourne encore 15 minutes.","Sers avec le pain."]},
 {nv:1,id:"d-teriyaki",m:"d",n:"Saumon laqué au miel et riz",t:20,i:{saumon:110,riz:75,miel:10,hverts:150,huile:3},pl:"sauce soja, gingembre",
  s:["Lance la cuisson du riz et des haricots verts.","Mélange la sauce soja, le miel et le gingembre.","Cuis le saumon dans l'huile, 4 minutes par face.","Verse la sauce et laisse-la épaissir 1 minute en arrosant le poisson."]},
 {nv:1,id:"d-mapo",m:"d",n:"Tofu épicé au bœuf haché",t:25,i:{tofu:125,boeuf:70,riz:65,poireau:80,huile:6},pl:"sauce soja, piment, ail, gingembre",
  s:["Lance la cuisson du riz.","Fais bien dorer le bœuf dans l'huile avec l'ail et le gingembre, 6 minutes.","Ajoute le poireau émincé, le piment, la sauce soja et un verre d'eau, 6 minutes.","Ajoute le tofu en dés, chauffe 5 minutes et sers sur le riz."]},
 {nv:1,id:"d-ramen",m:"d",nb:1,n:"Nouilles en bouillon, tofu et œuf",t:20,i:{nouilles:80,tofu:90,oeuf:1,epinards:100,champi:80,huile:5},pl:"bouillon, sauce soja, gingembre",
  s:["Cuis l'œuf 9 minutes à l'eau, puis écale-le.","Fais dorer le tofu et les champignons dans l'huile, 7 minutes.","Ajoute un demi-litre d'eau, le bouillon, la sauce soja, le gingembre et les épinards. Porte à ébullition 5 minutes.","Cuis les nouilles dedans selon le paquet et ajoute l'œuf."]},
 {nv:1,id:"d-pouletorange",m:"d",n:"Poulet à l'orange et riz",t:25,i:{poulet:130,riz:75,orange:1,miel:8,brocoli:150,huile:8},pl:"sauce soja, gingembre, ail",
  s:["Cuis le riz et le brocoli.","Fais dorer le poulet en dés dans l'huile, 8 minutes.","Ajoute le jus de l'orange, le miel, la sauce soja et le gingembre.","Laisse épaissir 4 minutes et sers avec le riz et le brocoli."]},
 {nv:1,id:"d-aigredoux",m:"d",n:"Dinde aigre-douce à l'ananas",t:25,i:{dinde:130,riz:70,ananas:100,poivron:100,oignon:40,huile:8},pl:"sauce soja, vinaigre, miel",
  s:["Lance la cuisson du riz.","Fais dorer la dinde en dés dans l'huile, 8 minutes.","Ajoute l'oignon et le poivron, 5 minutes à feu vif.","Ajoute l'ananas, la sauce soja, un peu de vinaigre et de miel, 3 minutes."]},
 {nv:1,id:"d-dindeamande",m:"d",n:"Dinde sautée au poivron et aux amandes",t:25,i:{dinde:130,poivron:130,amandes:15,riz:70,oignon:40,huile:5},pl:"sauce soja, piment, ail",
  s:["Lance la cuisson du riz.","Dore les amandes 2 minutes à sec, puis réserve-les.","Fais cuire la dinde en dés dans l'huile, 8 minutes.","Ajoute l'oignon, le poivron, l'ail et le piment 5 minutes, puis la sauce soja et les amandes."]},
 {nv:1,id:"d-padthai",m:"d",nb:1,n:"Nouilles aux crevettes, œuf et cacahuète",t:20,i:{nouilles:80,crevettes:120,oeuf:1,cacahuete:12,carotte:80,citron:0.5,huile:6},pl:"sauce soja, ail",
  s:["Cuis les nouilles selon le paquet et égoutte-les.","Fais sauter la carotte râpée et les crevettes dans l'huile, 5 minutes.","Pousse le tout sur un côté et brouille l'œuf, 2 minutes.","Ajoute les nouilles, le beurre de cacahuète, la sauce soja et le citron. Mélange 1 minute."]},
 {nv:1,id:"d-singapour",m:"d",n:"Nouilles au curry et aux crevettes",t:20,i:{nouilles:85,crevettes:140,poivron:100,ppois:100,oignon:40,huile:8},pl:"curry, sauce soja, ail",
  s:["Cuis les nouilles et les petits pois ensemble, puis égoutte.","Fais sauter l'oignon et le poivron dans l'huile, 5 minutes.","Ajoute les crevettes et le curry, 4 minutes.","Mélange avec les nouilles et la sauce soja."]},
 {nv:1,id:"d-tandoori",m:"d",four:1,n:"Poulet tandoori au four et riz",t:50,i:{cuisse:350,skyr:100,riz:70,carotte:120,citron:0.5},pl:"paprika, cumin, curry, ail, sel",
  s:["Retire la peau du poulet et entaille la chair.","Enrobe-le de la moitié du skyr, du citron, de l'ail et des épices.","Enfourne 40 minutes à 210 °C, jusqu'à ce que le jus soit clair.","Cuis le riz et sers avec la carotte râpée et le reste du skyr."]},
 {nv:1,id:"d-oeuftomate",m:"d",nb:1,n:"Œufs brouillés à la tomate et riz",t:15,i:{oeuf:3,tomates:200,riz:80,poireau:50,huile:10},pl:"sauce soja, miel",
  s:["Lance la cuisson du riz.","Brouille les œufs dans la moitié de l'huile, puis réserve-les.","Fais revenir le poireau et les tomates avec la sauce soja et un peu de miel, 6 minutes.","Remets les œufs, mélange et sers sur le riz."]},
 {nv:1,id:"d-curryrouges",m:"d",n:"Curry de haricots rouges et riz",t:25,i:{rouges:190,tomates:200,coco:50,oignon:60,riz:65,skyr:120,huile:6},pl:"curry, cumin, ail, gingembre",
  s:["Lance la cuisson du riz.","Fais dorer l'oignon, l'ail et les épices dans l'huile, 5 minutes.","Ajoute les tomates, les haricots et le lait de coco, puis laisse mijoter 12 minutes.","Sers avec le riz et le skyr."]},
 {nv:1,id:"d-congee",m:"d",n:"Soupe de riz au poulet et au gingembre",t:40,i:{riz:75,poulet:130,carotte:80,poireau:60,oeuf:1,huile:5},pl:"bouillon, gingembre, sauce soja",
  s:["Fais dorer le poulet en petits dés et le gingembre dans l'huile, 6 minutes.","Ajoute le riz, la carotte et trois quarts de litre de bouillon.","Laisse cuire 30 minutes à feu doux en remuant.","Ajoute le poireau et l'œuf battu, puis cuis encore 3 minutes."]},
 {nv:1,id:"d-tomkha",m:"d",n:"Soupe coco au poulet et champignons",t:25,i:{poulet:130,champi:120,coco:80,nouilles:60,poireau:60,citron:0.5,huile:3},pl:"bouillon, gingembre, piment",
  s:["Fais dorer le poulet en lanières et les champignons dans l'huile, 7 minutes.","Ajoute un demi-litre de bouillon, le lait de coco, le gingembre et le piment. Cuis 8 minutes.","Ajoute les nouilles et le poireau, 5 minutes.","Termine avec le jus de citron."]},
 {nv:1,id:"d-hvertsboeuf",m:"d",n:"Haricots verts sautés au bœuf et riz",t:20,i:{hverts:220,boeuf:110,riz:75,oignon:40,huile:8},pl:"sauce soja, ail, piment",
  s:["Cuis le riz, et les haricots verts 6 minutes à l'eau bouillante.","Fais bien dorer le bœuf dans l'huile, 6 minutes.","Ajoute l'oignon, l'ail et le piment, 3 minutes.","Ajoute les haricots verts et la sauce soja, puis fais sauter 3 minutes."]},
 {nv:1,id:"d-aubtofu",m:"d",n:"Aubergine et tofu à la sauce soja",t:25,i:{aubergine:220,tofu:150,riz:70,miel:8,huile:12},pl:"sauce soja, ail, gingembre, vinaigre",
  s:["Lance la cuisson du riz.","Fais dorer le tofu en bâtonnets dans un peu d'huile, 6 minutes, puis réserve-le.","Cuis l'aubergine en bâtonnets dans le reste d'huile, 10 minutes avec un couvercle.","Ajoute le tofu, la sauce soja, le miel, le vinaigre et l'ail, 2 minutes."]},
 {nv:1,id:"d-biryani",m:"d",n:"Riz épicé au poulet façon biryani",t:35,i:{riz:75,poulet:130,ppois:100,oignon:70,skyr:100,huile:8},pl:"curry, cumin, curcuma, sel",
  s:["Fais dorer l'oignon et le poulet en dés dans l'huile, 8 minutes.","Ajoute les épices et le riz, puis mélange 1 minute.","Couvre d'eau (deux fois et demie le volume du riz) et cuis à couvert le temps du paquet.","Ajoute les petits pois 5 minutes avant la fin. Sers avec le skyr."]},
 {nv:1,id:"d-katsu",m:"d",n:"Poulet pané et sauce curry",t:30,i:{poulet:130,avoine:25,oeuf:1,riz:65,carotte:120,oignon:40,huile:10},pl:"curry, bouillon, sel",
  s:["Lance le riz. Cuis la carotte et l'oignon avec le curry et un verre de bouillon, 15 minutes, puis mixe la sauce.","Aplatis le poulet, passe-le dans l'œuf battu puis dans l'avoine mixée.","Cuis-le dans l'huile, 5 minutes par face.","Tranche-le et sers avec le riz et la sauce."]},
 {nv:1,id:"d-keftas",m:"d",n:"Boulettes de bœuf au cumin et pommes de terre",t:35,i:{boeuf:115,pdt:300,tomates:200,oignon:50,huile:8},pl:"cumin, paprika, ail, sel",
  s:["Mélange le bœuf avec le cumin, l'ail et du sel, puis forme des boulettes.","Dore-les dans l'huile, 5 minutes.","Ajoute l'oignon, les pommes de terre en petits dés, les tomates et un verre d'eau.","Couvre et laisse mijoter 20 minutes."]},
 {nv:1,id:"d-falafel",m:"d",four:1,n:"Falafels au four, semoule et sauce skyr",t:35,i:{pois:220,avoine:25,oignon:40,semoule:50,skyr:150,huile:12},pl:"cumin, persil, ail, citron en bouteille",
  s:["Sèche bien les pois chiches, puis mixe-les avec l'oignon, l'avoine, le cumin et le persil.","Forme des boulettes et huile-les.","Enfourne 25 minutes à 200 °C en les retournant à mi-cuisson.","Sers avec la semoule et le skyr citronné."]},
 {nv:1,id:"d-koshari",m:"d",n:"Riz, pâtes et lentilles à l'égyptienne",t:35,i:{lentilles:60,riz:35,pates:35,pois:80,tomates:200,oignon:80,skyr:100,huile:10},pl:"cumin, vinaigre, ail, sel",
  s:["Cuis les lentilles 25 minutes, et le riz et les pâtes selon les paquets.","Fais dorer l'oignon émincé dans l'huile, 12 minutes.","Chauffe les tomates avec l'ail, le cumin et un peu de vinaigre, 8 minutes.","Mélange le tout avec les pois chiches. Sers avec l'oignon et le skyr."]},
 {nv:1,id:"d-chorba",m:"d",n:"Soupe de bœuf, boulgour et pois chiches",t:30,i:{boeuf:90,boulgour:50,pois:120,tomates:200,carotte:80,oignon:50,huile:5},pl:"cumin, paprika, menthe, sel",
  s:["Fais bien dorer l'oignon et le bœuf dans l'huile, 7 minutes.","Ajoute la carotte en dés, les épices, les tomates et trois verres d'eau. Cuis 10 minutes.","Ajoute le boulgour et les pois chiches, 12 minutes.","Parsème de menthe."]},
 {nv:1,id:"d-leblebi",m:"d",nb:1,n:"Soupe de pois chiches, œufs et pain grillé",t:25,i:{pois:220,oeuf:2,tomates:150,oignon:50,pain:70,huile:8},pl:"cumin, ail, citron en bouteille",
  s:["Fais dorer l'oignon, l'ail et le cumin dans l'huile, 4 minutes.","Ajoute les pois chiches, les tomates et deux verres d'eau. Cuis 15 minutes.","Cuis les œufs 9 minutes à l'eau, puis écale-les.","Sers la soupe avec les œufs, le citron et le pain grillé."]},
 {nv:1,id:"d-cuissetomate",m:"d",n:"Cuisses de poulet à la tomate et haricots blancs",t:50,i:{cuisse:350,hblancs:150,tomates:250,poivron:120,pain:50,huile:5},pl:"paprika, ail, thym, sel",
  s:["Dore le poulet dans l'huile, 5 minutes par face.","Ajoute le poivron, l'ail, le paprika et les tomates.","Couvre et laisse mijoter 35 minutes, jusqu'à ce que le jus du poulet soit clair.","Ajoute les haricots 5 minutes avant la fin et sers avec le pain."]},
 {nv:1,id:"d-paella",m:"d",n:"Paella de poulet et crevettes",t:35,i:{riz:80,poulet:80,crevettes:80,poivron:80,ppois:80,oignon:40,huile:8},pl:"curcuma, paprika, bouillon",
  s:["Fais dorer le poulet en dés et l'oignon dans l'huile, 7 minutes.","Ajoute le poivron, les épices et le riz, 2 minutes.","Verse le bouillon (deux fois et demie le volume du riz) et cuis à couvert le temps du paquet.","Ajoute les petits pois et les crevettes 6 minutes avant la fin."]},
 {nv:1,id:"d-ratatouille",m:"d",nb:1,n:"Ratatouille, œufs au plat et semoule",t:35,i:{aubergine:150,courgette:150,poivron:100,tomates:200,oeuf:3,semoule:60,huile:10},pl:"thym, ail, sel",
  s:["Fais dorer l'aubergine, la courgette et le poivron en dés dans l'huile, 10 minutes.","Ajoute l'ail, le thym et les tomates, puis laisse mijoter 18 minutes.","Prépare la semoule.","Cuis les œufs au plat et pose-les dessus."]},
 {nv:1,id:"d-saganaki",m:"d",n:"Crevettes à la tomate et à la feta",t:20,i:{crevettes:150,tomates:250,feta:40,oignon:40,boulgour:70,huile:8},pl:"ail, origan, piment",
  s:["Cuis le boulgour selon le paquet.","Fais dorer l'oignon et l'ail dans l'huile, 4 minutes.","Ajoute les tomates et l'origan, puis laisse réduire 8 minutes.","Ajoute les crevettes 5 minutes, puis émiette la feta."]},
 {nv:1,id:"d-gigantes",m:"d",n:"Haricots blancs à la grecque et feta",t:25,i:{hblancs:265,tomates:200,carotte:80,oignon:50,feta:50,pain:70,huile:8},pl:"origan, ail, sel",
  s:["Fais revenir l'oignon et la carotte en petits dés dans l'huile, 7 minutes.","Ajoute l'ail, l'origan et les tomates, 8 minutes.","Ajoute les haricots et laisse mijoter 7 minutes.","Émiette la feta et sers avec le pain."]},
 {nv:1,id:"d-boulgouraub",m:"d",n:"Boulgour à l'aubergine, pois chiches et feta",t:25,i:{boulgour:70,aubergine:200,pois:130,feta:50,skyr:80,huile:12},pl:"cumin, menthe, citron en bouteille",
  s:["Cuis le boulgour selon le paquet.","Fais dorer l'aubergine en dés dans l'huile avec le cumin, 12 minutes.","Mélange avec les pois chiches, le citron et la menthe.","Ajoute la feta et sers avec le skyr."]},
 {nv:1,id:"d-shawarma",m:"d",n:"Wraps de poulet aux épices et sauce skyr",t:20,i:{tortilla:124,poulet:130,chou:100,skyr:80,huile:6},pl:"cumin, paprika, ail, citron en bouteille",
  s:["Coupe le poulet en lanières et enrobe-le d'huile, de cumin et de paprika.","Cuis-le 8 minutes à feu vif.","Émince le chou et mélange le skyr avec l'ail et le citron.","Garnis les tortillas chaudes et roule-les."]},
 {nv:1,id:"d-wrapboeuf",m:"d",n:"Wraps de bœuf au cumin et carottes",t:15,i:{tortilla:124,boeuf:110,carotte:100,skyr:80,oignon:30,huile:3},pl:"cumin, menthe, sel",
  s:["Fais bien dorer l'oignon et le bœuf dans l'huile avec le cumin, 8 minutes.","Râpe la carotte.","Mélange le skyr avec la menthe.","Garnis les tortillas chaudes et roule-les."]},
 {nv:1,id:"d-tortillathon",m:"d",nb:1,n:"Tortilla de pommes de terre au thon",t:30,i:{oeuf:3,pdt:250,thon:65,oignon:50,huile:12},pl:"persil, sel, poivre",
  s:["Cuis les pommes de terre en fines rondelles et l'oignon dans l'huile, 15 minutes à couvert.","Bats les œufs avec le thon égoutté et le persil.","Verse sur les pommes de terre et cuis 6 minutes à feu doux.","Retourne avec une assiette et cuis encore 4 minutes."]},
 {nv:1,id:"d-lahmacun",m:"d",four:1,n:"Galettes croustillantes au bœuf façon lahmacun",t:20,i:{tortilla:124,boeuf:110,tomates:80,poivron:60,oignon:30,skyr:100},pl:"cumin, paprika, persil, sel",
  s:["Préchauffe le four à 220 °C.","Mixe le poivron, l'oignon et la tomate égouttée, puis mélange avec le bœuf et les épices.","Étale en couche très fine sur les tortillas.","Enfourne 12 minutes, jusqu'à ce que la viande soit bien cuite. Sers avec le skyr."]},
 {nv:1,id:"d-brochettes",m:"d",n:"Brochettes de dinde, semoule et poivrons",t:25,i:{dinde:140,poivron:130,oignon:40,semoule:80,skyr:80,huile:8},pl:"paprika, cumin, citron en bouteille",
  s:["Coupe la dinde, le poivron et l'oignon en morceaux.","Enrobe-les d'huile et d'épices, puis pique-les sur des brochettes.","Cuis 12 minutes à la poêle en tournant souvent.","Sers avec la semoule et le skyr citronné."]},
 {nv:1,id:"d-stroganoff",m:"d",n:"Pâtes au bœuf, champignons et crème",t:25,i:{pates:80,boeuf:100,champi:120,oignon:40,creme:40,huile:5},pl:"moutarde, paprika, poivre",
  s:["Cuis les pâtes selon le paquet.","Fais bien dorer l'oignon et le bœuf dans l'huile, 7 minutes.","Ajoute les champignons émincés et le paprika, 7 minutes.","Ajoute la crème et un peu de moutarde, puis mélange avec les pâtes."]},
 {nv:1,id:"d-soupechou",m:"d",n:"Soupe de chou, pommes de terre et poulet",t:35,i:{chou:200,pdt:250,poulet:120,carotte:100,pain:50,huile:6},pl:"bouillon, laurier, poivre",
  s:["Fais dorer le poulet en dés dans l'huile, 6 minutes.","Ajoute le chou émincé, la carotte et les pommes de terre en dés.","Couvre de bouillon, ajoute le laurier et cuis 25 minutes.","Sers avec le pain."]},
 {nv:1,id:"d-velbrocoli",m:"d",n:"Velouté de brocoli et tartines gratinées",t:25,i:{brocoli:300,pdt:150,lait:150,pain:90,emmental:40,oeuf:1},pl:"muscade, sel, poivre",
  s:["Cuis le brocoli et les pommes de terre en dés, 15 minutes à l'eau.","Égoutte, puis mixe avec le lait et la muscade.","Cuis l'œuf 10 minutes à l'eau.","Couvre le pain de fromage, passe-le 4 minutes au four chaud et sers avec la soupe et l'œuf."]},
 {nv:1,id:"d-velcarotte",m:"d",n:"Velouté de carottes et lentilles corail",t:25,i:{carotte:250,corail:80,oignon:50,skyr:120,pain:70,huile:8},pl:"cumin, sel",
  s:["Fais dorer l'oignon et le cumin dans l'huile, 4 minutes.","Ajoute les carottes en rondelles, les lentilles et trois verres d'eau.","Cuis 18 minutes, puis mixe.","Sers avec le skyr et le pain grillé."]},
 {nv:1,id:"d-souptomate",m:"d",n:"Soupe de tomate et croque jambon-fromage",t:20,i:{tomates:400,oignon:50,pain:110,jambon:85,emmental:25,lait:80,huile:5},pl:"thym, sel, poivre",
  s:["Fais fondre l'oignon dans l'huile, 4 minutes.","Ajoute les tomates, le thym et un verre d'eau, puis cuis 10 minutes.","Mixe avec le lait.","Garnis le pain de jambon et de fromage, puis dore-le 3 minutes par face à la poêle."]},
 {nv:1,id:"d-parmpoulet",m:"d",four:1,n:"Parmentier de poulet aux légumes",t:45,i:{pdt:320,poulet:120,carotte:100,ppois:80,tomates:120,lait:50,emmental:15,huile:5},pl:"thym, sel, poivre",
  s:["Cuis les pommes de terre 18 minutes à l'eau, puis écrase-les avec le lait.","Fais dorer le poulet en petits dés et la carotte dans l'huile, 8 minutes.","Ajoute les petits pois, les tomates et le thym, 6 minutes.","Couvre de purée et de fromage, puis enfourne 15 minutes à 210 °C."]},
 {nv:1,id:"d-painviande",m:"d",four:1,n:"Pain de viande et haricots verts",t:45,i:{boeuf:115,avoine:30,oeuf:1,carotte:60,oignon:40,tomates:60,hverts:200,pdt:200},pl:"moutarde, thym, sel",
  s:["Mélange le bœuf, l'avoine, l'œuf, la carotte et l'oignon râpés avec le thym.","Forme un petit pain et couvre-le de tomate mélangée à la moutarde.","Enfourne 32 minutes à 190 °C, jusqu'à ce que le centre soit bien cuit.","Cuis les pommes de terre et les haricots verts à l'eau et sers ensemble."]},
 {nv:1,id:"d-galettespdt",m:"d",nb:1,n:"Galettes de pommes de terre et fromage blanc",t:30,i:{pdt:350,oeuf:2,oignon:40,jambon:45,fblanc:150,huile:12},pl:"ciboulette, sel, poivre",
  s:["Râpe les pommes de terre et l'oignon, puis presse-les bien pour enlever l'eau.","Mélange avec les œufs, du sel et du poivre.","Cuis des galettes fines dans l'huile, 5 à 6 minutes par face.","Sers avec le jambon et le fromage blanc à la ciboulette."]},
 {nv:1,id:"d-gratinpoulet",m:"d",four:1,n:"Gratin de poulet, champignons et pommes de terre",t:45,i:{pdt:320,poulet:130,champi:120,creme:40,oignon:40,huile:6},pl:"thym, moutarde, sel",
  s:["Cuis les pommes de terre en fines rondelles, 8 minutes à l'eau.","Fais dorer le poulet en dés, l'oignon et les champignons dans l'huile, 9 minutes.","Ajoute la crème, la moutarde et le thym, puis verse dans un plat.","Couvre avec les pommes de terre et enfourne 25 minutes à 210 °C."]},
 {nv:1,id:"d-potee",m:"d",n:"Potée de saucisses, chou et carottes",t:35,i:{saucisse:140,chou:200,carotte:120,pdt:250,hblancs:80},pl:"laurier, thym, moutarde",
  s:["Émince le chou, puis coupe les carottes et les pommes de terre en dés.","Couvre d'eau, ajoute le laurier et le thym, et cuis 22 minutes.","Ajoute les saucisses et les haricots, 7 minutes.","Sers avec de la moutarde."]},
 {nv:1,id:"d-soupepoisson",m:"d",n:"Soupe crémeuse de colin et crevettes",t:30,i:{colin:150,crevettes:70,pdt:220,carotte:100,poireau:80,creme:40,pain:50,huile:5},pl:"bouillon, aneth, poivre",
  s:["Fais fondre le poireau et la carotte en petits dés dans l'huile, 5 minutes.","Ajoute les pommes de terre en dés et trois verres de bouillon. Cuis 13 minutes.","Ajoute le colin en morceaux et les crevettes, 7 minutes à petits bouillons.","Ajoute la crème et l'aneth. Sers avec le pain."]},
 {nv:1,id:"d-saladelent",m:"d",nb:1,n:"Salade tiède de lentilles, jambon et œuf",t:30,i:{lentilles:80,jambon:65,oeuf:1,carotte:80,oignon:30,pain:40,huile:10},pl:"moutarde, vinaigre, thym",
  s:["Cuis les lentilles 25 minutes à l'eau avec le thym, puis égoutte.","Cuis l'œuf 10 minutes à l'eau.","Mélange l'huile, la moutarde et le vinaigre.","Ajoute les lentilles, la carotte râpée, l'oignon et le jambon. Pose l'œuf dessus et sers avec le pain."]},
 {nv:1,id:"d-haricotstomate",m:"d",n:"Haricots blancs à la tomate et saucisses",t:15,i:{hblancs:200,saucisse:105,tomates:200,oignon:40,pain:60,huile:3},pl:"paprika, miel, moutarde",
  s:["Fais dorer l'oignon et les saucisses en rondelles dans l'huile, 5 minutes.","Ajoute les tomates, le paprika et un peu de miel, 5 minutes.","Ajoute les haricots et chauffe 5 minutes.","Sers avec le pain grillé."]},
 {nv:1,id:"d-pureeepinards",m:"d",n:"Purée aux épinards et saucisses de poulet",t:30,i:{pdt:350,epinards:180,lait:70,saucisse:140,fblanc:100},pl:"muscade, moutarde, sel",
  s:["Cuis les pommes de terre en dés, 15 minutes à l'eau.","Réchauffe les épinards et presse-les.","Écrase les pommes de terre avec le lait, puis ajoute les épinards et la muscade.","Dore les saucisses 6 minutes à la poêle. Sers avec le fromage blanc en dessert."]}
];
const RELEVE = "2026-12-28"; // prix Carrefour, en Drive
// Emplacements d'une journée : b matin, m midi, d soir, c collation. Le midi utilise les mêmes recettes que le soir.
const CASES = ["b","m","d"], TOUT = ["b","m","d","c"], TYPE = {b:"b",m:"d",d:"d",c:"c"}, CAP0 = {b:2,m:5,d:5};
let CAP = {...CAP0}, ACTIF = {b:true,m:false,d:true}, SEMAINE = 49, STOCK = {}, AISE = 1;
const actives = () => CASES.filter(c => ACTIF[c]), prixMax = t => { const L = CASES.filter(c => TYPE[c] === t), A = L.filter(c => ACTIF[c]); return Math.max(...(A.length ? A : L).map(c => CAP[c])); };
function mode(repas,cap,stock = {},o = {}) { // repas actifs, prix maximum de chacun, contenu du placard
  ENVIE = o.envie || []; NOTE = o.note || ""; ACTIF = {...repas}; CAP = {...cap}; STOCK = stock; const A = actives(); SEMAINE = Math.round(A.reduce((a,c) => a+CAP[c],0)*700)/100;
  AISE = Math.min(1,A.reduce((a,c) => a+CAP0[c],0)*7/(SEMAINE || 1)); // budget plus large : le prix pèse moins dans le choix
}
const COL = [ // collations sans cuisson, pour compléter les protéines de la journée
  {id:"c-skyr",n:"Skyr et banane",i:{skyr:200,banane:1}},{id:"c-fblanc",n:"Fromage blanc et amandes",i:{fblanc:250,amandes:20}},{id:"c-oeufs",n:"2 œufs durs et du pain",i:{oeuf:2,pain:40},t:10},
  {id:"c-cacahuete",n:"Tartine au beurre de cacahuète et lait",i:{pain:60,cacahuete:20,lait:250}},{id:"c-jambon",n:"Pain et jambon blanc",i:{pain:60,jambon:85}},{id:"c-cottage",n:"Cottage cheese et pomme",i:{cottage:180,pomme:1}},{id:"c-avoine",n:"Skyr, flocons d'avoine et miel",i:{skyr:250,avoine:40,miel:10}},{id:"c-thon",n:"Tartine au thon",i:{thon:65,pain:60}}];
const GARDE = Object.keys(ING).filter(k => ING[k].long);
for (const c of COL) { c.m = "c"; c.t ??= 3; c.pl = "rien"; c.s = []; }
const BY = Object.fromEntries([...REC,...COL].map(r => [r.id,r]));
const classe = r => {
  const has = (...a) => a.some(k => r.i[k]);
  r.legume = has("lentilles","corail","pois","rouges","hblancs"); r.gras = has("saumon","sardine","maquereau");
  r.poisson = r.gras || has("colin","thon","crevettes","cabillaud"); r.rouge = has("boeuf"); r.viande = has("poulet","cuisse","dinde","boeuf","porc","jambon","saucisse");
  r.base = r.poisson ? "poisson" : has("poulet","cuisse","dinde","saucisse") ? "volaille" : r.rouge ? "boeuf" : has("porc","jambon") ? "porc" : "vege";
};
[...REC,...COL].forEach(classe);
// Envies : cuisines rangées à la main, « léger » et « végétarien » calculés d'après les ingrédients.
const CUISINE = {
  italien:"cannelloni alfredo crevpiment minestrone patescourge saladepates margherita patesaub patesboeufpoiv croqueital aubmozza pates-thon bolo dinde-pois crevettes-pates saumon-pates thon-gratin sardines-pates poulet-pates dinde-gnocchis lasagnes carbo mozza-pois pizzatortilla pizzapoulet risotto risottochampi maqpates pouletgnocchi poulettomatefour lentbolo ricottapates frittata v-gnocchijambon coquillettes",
  asiatique:"teriyaki mapo ramen pouletorange aigredoux dindeamande padthai singapour tandoori oeuftomate curryrouges congee tomkha hvertsboeuf aubtofu biryani katsu tofu curry dahl dinde-chou crevettes-nouilles crevettes-curry porc-riz colin-coco poulet-coco boeuf-riz corail-coco tofu-nouilles riz-oeufs crevettesriz porccaramel porccurry pouletcacahuete pouletnouilles dindecurrychou boeufnouilles tofucoco saumon-riz v-nouillesoeuf v-crevrapide saumonlentcorail",
  mexicain:"tacospoisson fajitaspois bolmex chilicourge boeufcacao soupemais quesapoulet galetteshar saladecrev wrapfeta chili poulet-fajitas dinde-chili burrito chili-veg quesadillas crevettestacos dindewrap tacosboeuf v-wrapthon v-quesarapide",
  soleil:"keftas falafel koshari chorba leblebi cuissetomate paella ratatouille saganaki gigantes boulgouraub shawarma wrapboeuf tortillathon lahmacun brochettes sardines shakshuka colin-semoule poulet-semoule poulet-basq boulettes moussaka aubfeta pouletaubergine v-couscousfeta v-semoulesardine pouletcitron pois-epinards lentilles-feta poischoufleur dindeescalope pouletquinoa",
  maison:"stroganoff soupechou velbrocoli velcarotte souptomate parmpoulet painviande galettespdt gratinpoulet potee soupepoisson saladelent haricotstomate pureeepinards saumon colin maquereau soupe poulet-four colin-four porc-pommes porc-lentilles cuisses cuisses-riz dinde-creme hachis thon-pdt sardines-pdt galettecomplete galettesaumon cabillaudpuree parmentierpoisson porcchou saucisselent saucissepuree boeufcarottes courgefarcie jambonendive choufleurgratin v-croque v-omelette omelette"};
for (const c in CUISINE) for (const x of CUISINE[c].split(" ")) BY["d-"+x].cui = c;
const RICHE = ["emmental","mozza","parmesan","feta","creme","coco","ricotta","gnocchi","saucisse","jambon","bun","cacahuete"];
const ENVIES = {vege:["Végétarien",r => !r.viande && !r.poisson],italien:["Italien",r => r.cui === "italien"],asiatique:["Asiatique",r => r.cui === "asiatique"],mexicain:["Mexicain",r => r.cui === "mexicain"],soleil:["Méditerranée et Orient",r => r.cui === "soleil"],maison:["Cuisine de chez nous",r => r.cui === "maison"],
  leger:["Léger",r => !RICHE.some(k => r.i[k]) && Object.keys(r.i).reduce((a,k) => a+(ING[k].f === "Légumes" ? r.i[k] : 0),0) >= 150],poisson:["Poisson",r => r.poisson],vite:["15 min ou moins",r => r.t <= 15]};
let ENVIE = [], NOTE = ""; // envies choisies, Nutri-Score minimum
const envie = r => { const L = ENVIE.filter(e => e !== "vege"); return (L.length === ENVIE.length || ENVIES.vege[1](r)) && (!L.length || L.some(e => ENVIES[e][1](r))); }; // « végétarien » se combine avec les autres envies
const noteOk = (k,n = NOTE) => !n || k === "huile" || !NS[k] || NS[k].toUpperCase() <= n; // l'huile de cuisson n'est pas comptée
// Besoins : formule de Mifflin-St Jeor × activité, plus 300 kcal et 1,8 g de protéines par kilo pour prendre du muscle.
// Sans sport : pas de surplus et 1,4 g par kilo, car le surplus irait surtout en graisse.
const ACT = {1.375:"1 à 2 séances de sport par semaine",1.55:"3 à 4 séances de sport par semaine",1.725:"5 séances ou plus par semaine",1.2:"Pas encore de séances"};
function besoins(p) {
  if (!p) return {k:2600,p:120};
  const m = 10*p.poids+6.25*p.taille-5*p.age+(p.sexe === "f" ? -161 : 5);
  const sport = p.act > 1.2;
  return {k:Math.round((m*p.act+(sport ? 300 : 0)+(p.adj || 0))/50)*50,p:Math.round((sport ? 1.8 : 1.4)*p.poids)};
}
const PART = {b:{k:.25,p:.25},d:{k:.35,p:.33}}; // le reste : midi et collation
const MAX = {riz:130,pates:140,semoule:130,boulgour:130,nouilles:130,quinoa:120,sarrasin:165,bun:160,gnocchi:350,tortilla:186,pain:165,avoine:110,pdt:450,patate:400,huile:20,noix:35,amandes:35,cacahuete:45,miel:25}; // énergie, par portion
const UNITE = {tortilla:62,sarrasin:55,bun:80}; // vendus à la pièce
const FIXE = ["avocat","thon","sardine","maquereau","citron","oignon","choco","coco","creme"], PROT = ["Viandes","Poissons","Œufs et produits laitiers","Légumes secs et tofu"];
const somme = i => { let c = 0, p = 0, k = 0; for (const x in i) { const g = ING[x], q = i[x]; c += g.p*(g.u === "pc" ? q : q/1000); p += g.pr*(g.u === "pc" ? q : q/100); k += g.k*(g.u === "pc" ? q : q/100); } return {c:Math.round(c*100)/100,p:Math.round(p),k:Math.round(k/10)*10}; };
function ajuste(r,B) { // cherche les quantités les plus proches des besoins, sans dépasser le prix maximum
  const K = B.k*PART[r.m].k, P = B.p*PART[r.m].p, max = prixMax(r.m); let best, bs = 1e9;
  for (let y = .8; y < 1.45; y += .1) for (let x = .6; x < 2.9; x += .1) {
    const i = {};
    for (const n in r.i) { const g = ING[n], q = r.i[n];
      let v = FIXE.includes(n) ? q : MAX[n] ? Math.min(q*x,Math.max(q,MAX[n])) : PROT.includes(g.f) ? q*y : q;
      if (!FIXE.includes(n)) v = g.u === "pc" ? Math.max(1,Math.round(v)) : UNITE[n] ? Math.max(1,Math.round(v/UNITE[n]))*UNITE[n] :  Math.max(5,Math.round(v/5)*5); i[n] = v; }
    const s = somme(i), e = Math.abs(s.k-K)/K + 1.5*Math.max(0,P-s.p)/P + .4*Math.max(0,s.p-P*1.15)/P + (s.c > max ? 5+s.c : 0) + Math.abs(y-1)*.05;
    if (e < bs) { bs = e; best = {i,...s}; }
  }
  return best;
}
// Recettes et ingrédients ajoutés par l'utilisateur. Leurs quantités restent telles quelles.
function perso(rec = [],ing = {}) {
  for (let i = REC.length-1; i >= 0; i--) if (REC[i].perso) { delete BY[REC[i].id]; REC.splice(i,1); }
  for (const k in ING) if (ING[k].perso && !ing[k]) delete ING[k];
  for (const k in ing) ING[k] = {n:ing[k].n,p:ing[k].p/ing[k].w*1000,pr:ing[k].pr,k:ing[k].k,u:"g",c:"#9db8a5",f:ing[k].f,long:1,w:[ing[k].w,"paquet"],perso:1};
  for (const x of rec) { const r = {...x,pl:"rien",perso:1}; classe(r); REC.push(r); BY[r.id] = r; }
}
let PO = {}, BES; // portions par recette
function regle(prof) { BES = besoins(prof); PO = Object.fromEntries([...REC.map(r => [r.id,r.perso ? {i:r.i,...somme(r.i)} : ajuste(r,BES)]),...COL.map(r => [r.id,{i:r.i,...somme(r.i)}])]); }
regle(null);
let NON = new Set(), OUI = new Set(), GOUT = {};
function gouts(oui = [],non = []) { // apprend les ingrédients aimés à partir des recettes validées et refusées
  OUI = new Set(oui); NON = new Set(non); const T = {}; GOUT = {};
  for (const [L,v] of [[oui,1],[non,-1]]) for (const id of L) for (const k in BY[id].i) { if (k === "huile" || k === "oignon") continue; const x = T[k] ??= [0,0]; x[0] += v; x[1]++; }
  for (const k in T) GOUT[k] = T[k][0]/(T[k][1]+2);
}
const affinite = r => { const L = Object.keys(r.i).filter(k => GOUT[k] !== undefined); return L.length ? L.reduce((a,k) => a+GOUT[k],0)/L.length : 0; };
const pool = (m,excl) => possibles(m,excl).filter(r => !NON.has(r.id)), possibles = (m,excl) => REC.filter(r => r.m === TYPE[m] && PO[r.id].c <= CAP[m] && !Object.keys(r.i).some(k => excl.includes(k) || (!r.perso && !noteOk(k))));
function rng(s) { return () => { s = (s*1664525+1013904223) >>> 0; return s/4294967296; }; }
const melange = (a,rnd) => { a = [...a]; for (let i = a.length-1; i > 0; i--) { const j = Math.floor(rnd()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; };
// Deux dîners identiques de suite (lundi-mardi, mercredi-jeudi, vendredi-samedi) = cuisinés en une fois.
const reste = (meals,i) => i%2 === 1 && !!meals[i].d && meals[i].d === meals[i-1].d;
const double = (meals,i) => i%2 === 0 && i < 6 && !!meals[i].d && meals[i].d === meals[i+1].d;
function bilan(meals) {
  const I = meals.flatMap(x => TOUT.map(c => x[c])).filter(i => BY[i]), n = f => I.filter(i => BY[i][f]).length, t = f => I.reduce((a,i) => a+PO[i][f],0);
  return {cout:t("c"),prot:t("p")/7,kcal:t("k")/7,legume:n("legume"),poisson:n("poisson"),gras:n("gras"),rouge:n("rouge")};
}
function courses(meals,stock = STOCK) { // k, q = quantité utilisée, n = nombre à acheter, a = quantité achetée, c = prix à payer
  const Q = {};
  for (const x of meals) for (const m of TOUT) { const i = PO[x[m]]?.i; for (const k in i) Q[k] = (Q[k]||0)+i[k]; }
  if (stock) for (const k in Q) { Q[k] -= stock[k] || 0; if (Q[k] < (ING[k].u === "pc" ? .25 : 3)) delete Q[k]; } // ce qui est déjà au placard ne s'achète pas
  return Object.entries(Q).map(([k,q]) => { const g = ING[k], t = g.w ? g.w[0] : g.u === "pc" ? 1 : 50, n = Math.ceil(q/t-1e-9), a = n*t;
    return {k,q,n,a,pack:g.w?.[1],c:Math.round(g.p*(g.u === "pc" ? a : a/1000)*100)/100}; });
}
function note(meals,fav = [],deux = false) { // plus bas = mieux
  const b = bilan(meals); let s = Math.max(0,2-b.legume)*50+Math.max(0,2-b.poisson)*50+(b.gras ? 0 : 50)+Math.max(0,b.poisson-4)*12+Math.max(0,b.rouge-2)*30;
  const vus = new Set();
  meals.forEach((x,i) => { const d = BY[x.d], e = i && BY[meals[i-1].d], l = BY[x.m];
    if (l) { if (vus.has(x.m)) s += 200; vus.add(x.m); if (d && l.base === d.base) s += 8; if (e && l.base === e.base) s += 4; if (i < 5) s += Math.max(0,l.t-25)*.2; }
    if (d && e && d !== e && d.base === e.base) s += 8; if (d && i < 5 && !(deux && reste(meals,i))) s += Math.max(0,d.t-30)*.2; // plus rapide en semaine
    if (i && x.b && x.b === meals[i-1].b) s += 12;
    if (x.d && !(deux && reste(meals,i))) { if (vus.has(x.d)) s += deux ? 40 : 200; vus.add(x.d); }
    for (const r of [x.b,x.m,x.d]) { if (fav.includes(r)) s -= 5; if (r && ENVIE.length && BY[r].m === "d" && !envie(BY[r])) s += 26; if (r && !OUI.has(r)) s += (OUI.size ? 9 : 0)-6*affinite(BY[r]); } });
  const L = courses(meals); s += Math.max(0,L.reduce((a,x) => a+x.c,0)-SEMAINE+1)*8; // reste sous le budget en caisse
  for (const k in STOCK) if (!ING[k]?.long) { const g = ING[k], q = STOCK[k]-meals.reduce((a,x) => a+TOUT.reduce((b,c) => b+(PO[x[c]]?.i[k] || 0),0),0); if (q > 0) s += q*g.p/(g.u === "pc" ? 1 : 1000); } // finir le frais du placard
  return s+L.reduce((a,x) => a+(ING[x.k].long ? .7 : 1.2)*AISE*x.c,0); // limite les paquets entamés
}
// Évite de reproposer les plats de la semaine d'avant, sauf s'il ne reste plus assez de choix.
const neuf = (T,avant = []) => { const N = T.filter(r => !avant.includes(r.id)); return N.length >= (ACTIF.m && ACTIF.d ? 24 : 14) ? N : T; };
// Remplace un repas à la fois tant que la semaine s'améliore : c'est ce qui fait partager les paquets entre plusieurs plats.
function affine(meals,places,{excl = [],fav = [],deux = false,avant = []} = {},rnd = Math.random) {
  const m = meals.map(x => ({...x})); let s = note(m,fav,deux);
  const P = {}; for (const k of new Set(places.map(x => x[0]))) { const T = pool(k,excl), o = T.filter(r => OUI.has(r.id)); P[k] = [...(ENVIE.length && k !== "b" ? melange(neuf(T.filter(envie),avant),rnd).slice(0,40) : []),...melange(neuf(o,avant),rnd).slice(0,30),...melange(neuf(T.filter(r => !OUI.has(r.id)),avant),rnd).slice(0,40)]; }
  for (let tour = 0; tour < 3; tour++) { let mieux = false;
    for (const [k,...J] of melange(places,rnd)) { let garde = m[J[0]][k];
      for (const r of P[k]) { if (J.length > 1 && k === "d" && r.nb) continue; if (r.id === garde) continue; for (const j of J) m[j][k] = r.id; const n = note(m,fav,deux); if (n < s-1e-6) { s = n; garde = r.id; mieux = true; } }
      for (const j of J) m[j][k] = garde; }
    if (!mieux) break; }
  return m;
}
function varie(meals,o,rnd) { // un plat différent chaque soir : garde le premier soir, change le second
  const vus = new Set(), J = []; meals.forEach((x,i) => { for (const c of ["m","d"]) { if (x[c] && vus.has(x[c])) J.push([c,i]); vus.add(x[c]); } });
  return J.length ? affine(meals,J,{...o,deux:false},rnd) : meals;
}
const caisse = m => courses(m).reduce((a,x) => a+x.c,0);
function generer(o = {},rnd = Math.random) { // jusqu'à 4 essais pour tenir dans le budget de la semaine
  let m = compose(o,rnd);
  for (let i = 0; i < 3 && caisse(m) > SEMAINE; i++) { const n = compose(o,rnd); if (note(n,o.fav,o.deux) < note(m,o.fav,o.deux)) m = n; }
  return m;
}
function compose({excl = [],fav = [],deux = false,avant = []} = {},rnd = Math.random) {
  const tire = k => { const T = pool(k,excl); return [...neuf(T.filter(r => OUI.has(r.id)),avant),...neuf(T.filter(r => !OUI.has(r.id)),avant)]; }, B0 = ACTIF.b ? tire("b") : [], D0 = ACTIF.d ? tire("d") : [], M0 = ACTIF.m ? tire("m") : []; let best, bs = 1e9;
  const vivier = (P,n) => { const o = P.filter(r => OUI.has(r.id)); return o.length >= n ? o : o.concat(melange(P.filter(r => !OUI.has(r.id)),rnd).sort((a,b) => affinite(b)-affinite(a)).slice(0,Math.max(12,n))); };
  for (let t = 0; t < 300; t++) { // surtout des recettes validées, puis quelques essais plus larges pour garder l'équilibre
    const large = t%4 === 3, B = large ? B0 : vivier(B0,4), D = large ? D0 : vivier(D0,deux ? 5 : 8), R = D.filter(r => !r.nb);
    const b4 = melange(B,rnd).slice(0,4), b = [0,1,2,3,0,1,2].map(i => b4.length ? b4[i%b4.length].id : null); let d;
    if (deux) { const p = melange(R,rnd), s = melange(D,rnd).find(r => !p.slice(0,3).includes(r)) || D[0]; d = [0,0,1,1,2,2].map(i => p.length ? p[i%p.length].id : null).concat(s?.id ?? null); }
    else { const p = melange(D,rnd); d = b.map((_,i) => p.length ? p[i%p.length].id : null); }
    const p2 = ACTIF.m ? melange(M0.filter(r => !d.includes(r.id)),rnd) : [], m = b.map((x,i) => ({b:x,m:p2.length ? p2[i%p2.length].id : null,d:d[i]})), s = note(m,fav,deux);
    if (s < bs) { bs = s; best = m; }
  }
  const P = c => best.every(x => x[c]);
  return affine(best,[...(P("b") ? [["b",0,4],["b",1,5],["b",2,6],["b",3]] : []),...(P("m") ? best.map((_,i) => ["m",i]) : []),...(!P("d") ? [] : deux ? [["d",0,1],["d",2,3],["d",4,5],["d",6]] : best.map((_,i) => ["d",i]))],{excl,fav,deux,avant},rnd);
}
if (typeof module !== "undefined") module.exports = {NS,ENVIES,noteOk,perso,mode,actives,caisse,CASES,COL,SEM:() => SEMAINE,gouts,affinite,ING,REC,BY,CAP:() => CAP,PO:() => PO,BES:() => BES,regle,pool,rng,bilan,generer,varie,note,courses,reste,double};
