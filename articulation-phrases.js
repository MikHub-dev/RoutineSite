// Routine « Virelangues et articulation en 25 jours » : 2 virelangues (v1, v2) et 2 phrases d'articulation (a1, a2) par jour.
// Les 100 phrases sont celles de CultureGSite (thème Langue, fiches « Articulation » et « Virelangues », 50 chacune), telles quelles ;
// no : numéro dans la fiche. Chaque phrase sert une seule fois ; l'ordre va des plus courtes aux plus longues, avec une courte et
// une plus longue de chaque sorte par jour. Quelques phrases figurent dans les deux fiches : elles tombent à des jours différents.

// Sons à soigner : [sons notés, dans l'alphabet simplifié d'articulation-mesures.js (S = ch, J = j, Y = ill, W = u/ou glissé, U = u, u = ou,
// A = an, O = on, I = in), nom affiché, conseil]
const SONS_A_SOIGNER = {
  "s": ["s", "S", "Langue derrière les dents du bas, lèvres étirées : un souffle net, sans le transformer en Z ni en CH."],
  "s-ch": ["sS", "S et CH", "S : lèvres étirées, langue derrière les dents. CH : lèvres en avant, langue un peu plus en arrière."],
  "s-ch-j": ["sSJ", "S, CH et J", "Trois sons voisins : ralentis juste avant chaque changement de position des lèvres."],
  "s-z": ["sz", "S et Z", "Même position de la langue pour les deux : S est un souffle, Z fait vibrer la gorge."],
  "s-k": ["sk", "S et C dur", "Fais entendre le souffle du S, puis le claquement du C au fond du palais, sans avaler l'un des deux."],
  "s-l": ["sl", "S et L", "S : un souffle derrière les dents. L : la pointe de la langue monte derrière les dents du haut."],
  "s-t": ["str", "S, T et groupes STR", "Le S souffle, puis la langue frappe le T : ne saute aucune consonne de « statistique »."],
  "s-ui": ["sWi", "S et UI", "Pour UI, pars des lèvres très rondes, puis étire-les vite vers le I."],
  "s-nas": ["sIA", "S, IN et AN", "Lèvres étirées pour S et IN, bouche ouverte pour AN."],
  "ui": ["Wi", "UI", "Pars des lèvres très rondes, puis étire-les vite vers le I : huit, cuit, nuit."],
  "gr": ["gkr", "GR et CR", "Le fond de la langue claque sur le palais, puis le R suit aussitôt. Détache bien chaque groupe."],
  "kr": ["kr", "CR", "Le C claque au fond du palais et le R suit aussitôt, sans voyelle entre les deux."],
  "k-r": ["kr", "C dur et R", "C claque au fond du palais ; le R se forme juste derrière, dans la gorge. Va au bout de chaque « corde »."],
  "r-k": ["rk", "R et C dur", "Dans les mots très longs, détache chaque syllabe et fais entendre tous les R et tous les C."],
  "k-t": ["kt", "C dur et T", "C claque au fond du palais, T claque derrière les dents du haut : fais sentir la différence."],
  "k-b": ["kb", "C dur et B", "C claque au fond du palais, B ouvre les deux lèvres. Garde les voyelles bien distinctes."],
  "k-nas": ["ktO", "C dur, T et ON", "Lèvres rondes et presque fermées pour ON, puis un T net : compte, content."],
  "td": ["td", "T et D", "La pointe de la langue frappe derrière les dents du haut. Pour D, la gorge vibre ; pour T, non."],
  "t-d": ["td", "T et D", "Chaque T doit s'entendre séparément, même quand ils se suivent. La gorge vibre seulement pour D."],
  "t-nas": ["tAO", "T, AN et ON", "Un T net à chaque syllabe, bouche ouverte pour AN, lèvres rondes pour ON."],
  "t-u": ["tU", "T et U", "Un T net derrière les dents, puis des lèvres très rondes et en avant pour U."],
  "t-r": ["tr", "T et R", "Le T claque derrière les dents, le R se forme dans la gorge : ne les mélange pas."],
  "t-l": ["ltn", "L, T et N", "Les trois sons se font au même endroit, derrière les dents du haut : L laisse passer l'air sur les côtés, N par le nez."],
  "tr": ["tr", "TR", "Prononce le T puis le R l'un après l'autre, sans voyelle entre eux et sans avaler le R."],
  "rt": ["rt", "R et T", "Fais entendre chaque R au fond de la gorge et chaque T derrière les dents."],
  "r-l": ["rl", "R et L", "R se forme au fond de la gorge, L avec la pointe de la langue derrière les dents du haut."],
  "r-d": ["rd", "R et D", "Beaucoup de R très proches : garde chacun audible, et un D net, surtout dans « redoreras »."],
  "pb": ["pb", "P et B", "Ferme bien les deux lèvres avant de les ouvrir d'un coup. Pour B, la gorge vibre ; pour P, non."],
  "p": ["p", "P", "Ferme bien les deux lèvres avant chaque P, puis ouvre-les d'un coup sec."],
  "p-ch": ["pS", "P et CH", "Lèvres fermées puis ouvertes d'un coup pour P, lèvres en avant pour CH."],
  "p-n": ["pn", "P et N", "Lèvres fermées pour P, pointe de la langue et air par le nez pour N."],
  "p-s": ["psz", "P, S et Z", "Attention à la différence entre S (poisson) et Z (poison) : elle change le mot."],
  "p-l": ["pl", "PL et U", "La langue se prépare pour le L pendant que les lèvres sont fermées sur le P."],
  "p-t": ["pt", "P et T", "P ouvre les lèvres, T claque derrière les dents : alterne-les sans les confondre."],
  "p-f": ["pfv", "P, F et V", "P ferme les deux lèvres ; F et V posent les dents du haut sur la lèvre du bas."],
  "p-nas": ["pWI", "P et OIN", "Lèvres fermées pour P, puis très rondes, puis étirées pour finir OIN."],
  "b-ch": ["bS", "B et CH", "B ouvre les deux lèvres, CH les pousse en avant."],
  "mn": ["mn", "M et N", "L'air sort par le nez : lèvres fermées pour M, pointe de la langue pour N."],
  "m-r": ["mr", "M et R", "Lèvres fermées pour M, R au fond de la gorge. Ne colle pas les mots entre eux."],
  "l-m": ["lm", "L et M", "Pointe de la langue pour L, lèvres fermées pour M. Marque bien les coupures : ce sont elles qui changent le sens."],
  "vl": ["vl", "V et L", "V : dents du haut sur la lèvre du bas. L : pointe de la langue derrière les dents du haut."],
  "v-r": ["vr", "V et R", "V : dents du haut sur la lèvre du bas et gorge qui vibre. Le R vient ensuite, au fond de la gorge."],
  "f-w": ["fwa", "F et OI", "Dents du haut sur la lèvre du bas pour F, puis lèvres rondes qui s'ouvrent vite pour OI."],
  "f-v-nas": ["fvIA", "F, V, IN et AN", "F est un souffle, V fait vibrer la gorge. Lèvres étirées pour IN, bouche ouverte pour AN."],
  "x": ["ksgz", "X (KS et GZ)", "X cache deux sons : KS comme dans taxe, GZ comme dans exige. Fais entendre les deux."],
  "j": ["J", "J", "Lèvres bien en avant et gorge qui vibre."],
  "j-nd": ["JAd", "J, AN et D", "Lèvres en avant pour J, bouche ouverte pour AN, puis va jusqu'au bout du mot : gendarme."],
  "j-nas": ["JSA", "J, CH et AN", "J fait vibrer la gorge, CH est un souffle : ange, change."],
  "j-r": ["Jr", "J et R", "J avec les lèvres en avant, R au fond de la gorge : détache chaque syllabe de « régénérerait »."],
  "j-z": ["JzS", "J, Z et CH", "J et CH avec les lèvres en avant, Z avec les lèvres étirées."],
  "l": ["l", "L", "La pointe de la langue monte derrière les dents du haut à chaque L, puis redescend."],
  "l-gr": ["lbkfgp", "BL, CL, FL, GL et PL", "La langue se prépare pour le L pendant la première consonne : les deux sons s'enchaînent sans pause."],
  "n-ch": ["nS", "N et CH", "N : l'air passe par le nez. CH : lèvres en avant et souffle."],
  "u-ou": ["Uutl", "U, T et L", "Lèvres très rondes et en avant pour U, avec un T net avant."],
  "y": ["Y", "EIL et EUIL", "Fais bien entendre le son mouillé à la fin du mot, sans l'avaler : abeille, écureuil."]
};

const ph = (no, sons, texte) => ({ no, texte, sons: SONS_A_SOIGNER[sons][0], nomSons: SONS_A_SOIGNER[sons][1], conseil: SONS_A_SOIGNER[sons][2] });
const JOURS_ARTICULATION = [
  { // jour 1
    v1: ph(41, "p-f", "Le poivre fait fièvre à la pauvre pieuvre."),
    v2: ph(49, "j-z", "Julie joue du jazz en juillet chez Zoé ; chez Julie, Zoé joue du jazz en janvier."),
    a1: ph(31, "s-ch", "Douze douches douces."),
    a2: ph(39, "u-ou", "As-tu vu le tutu de tulle de Lili d'Honolulu ?") },
  { // jour 2
    v1: ph(29, "s-ui", "Je suis ce que je suis, et si je suis ce que je suis, qu'est-ce que je suis ?"),
    v2: ph(1, "ui", "Donnez-lui à minuit huit fruits cuits et si ces huit fruits cuits lui nuisent, donnez-lui huit fruits crus."),
    a1: ph(32, "s-ch", "Cinq chiens chassent six chats."),
    a2: ph(40, "s-z", "Ces cerises sont si sûres qu'on ne sait pas si c'en sont.") },
  { // jour 3
    v1: ph(13, "gr", "Un dragon gradé, un gradé dragon."),
    v2: ph(38, "s-nas", "Cinq capucins, sains de corps et d'esprit, le corps ceint d'une ceinture, portaient sur leur sein le seing du Saint-Père."),
    a1: ph(33, "s-ch-j", "Suis-je bien chez ce cher Serge ?"),
    a2: ph(43, "s-z", "Zazie causait avec sa cousine en cousant.") },
  { // jour 4
    v1: ph(22, "k-b", "Qu'a bu l'âne au quai ? Au quai, l'âne a bu l'eau."),
    v2: ph(50, "ui", "Huit cuistots cuisent huit biscuits la nuit ; la suie nuit aux biscuits, et huit biscuits cuits sont détruits."),
    a1: ph(21, "ui", "Huit huîtres crues, huit truites cuites."),
    a2: ph(45, "r-l", "La roue sur la rue roule ; la rue sous la roue reste.") },
  { // jour 5
    v1: ph(23, "m-r", "Le mur murant Paris rend Paris murmurant."),
    v2: ph(12, "s-k", "Six cents scies scient cent cigares, six cents scies scient six cents cigares, six cents scies scient six cent six cigares."),
    a1: ph(42, "b-ch", "Brosse la bâche, bâche la brosse."),
    a2: ph(5, "td", "Didon dîna, dit-on, du dos d'un dodu dindon.") },
  { // jour 6
    v1: ph(40, "s-k", "Ces Basques se passent ce casque et ce masque jusqu'à ce que ce masque et ce casque se cassent."),
    v2: ph(18, "vl", "La cavale au Valaque avala l'eau du lac et l'eau du lac lava la cavale au Valaque."),
    a1: ph(38, "t-nas", "Dans ta tente, ta tante t'attend."),
    a2: ph(48, "f-v-nas", "Vingt fois Vincent vend son vin fin, vingt fois Fanfan en veut enfin.") },
  { // jour 7
    v1: ph(35, "s-k", "« Le blé s'moud-il ? L'habit s'coud-il ? » « Oui, l'blé s'moud, l'habit s'coud. »"),
    v2: ph(7, "s", "Ciel si c'est cinq sous ces six ou sept saucissons-ci, c'est cent cinq sous ces cent sept saucissons aussi."),
    a1: ph(1, "ui", "Fruits frais, fruits frits, fruits cuits, fruits crus."),
    a2: ph(50, "l-gr", "Clément glisse sur la glace, Blanche claque le placard, Florent plie la flanelle.") },
  { // jour 8
    v1: ph(26, "t-nas", "Si ton tonton tond mon tonton, mon tonton sera tondu."),
    v2: ph(15, "rt", "Rat vit rôt, rôt tenta rat, rat mit patte à rôt, rôt brûla pattes à rat, rat secoua pattes et quitta rôt."),
    a1: ph(2, "gr", "Trois très gros, gras, grands rats gris grattent."),
    a2: ph(13, "p-ch", "Un pêcheur pêchait sous un pêcher qui l'empêchait de bien pêcher.") },
  { // jour 9
    v1: ph(45, "s-ch", "Seize chimistes suisses chauffent sans cesse six cents sachets de soja séché."),
    v2: ph(20, "s-ch", "Natacha n'attacha pas son chat Pacha, qui s'échappa. Cela fâcha Sacha, qui chassa Natacha."),
    a1: ph(30, "p-n", "Panier, piano, panier, piano."),
    a2: ph(23, "gr", "Trois très gros rats dans trois très grands trous rongèrent trois très gros grains d'orge.") },
  { // jour 10
    v1: ph(27, "p", "Pauvre petit pêcheur, prends patience pour pouvoir prendre plusieurs petits poissons."),
    v2: ph(24, "t-r", "Tas de riz, tas de rats. Tas de riz tentant, tas de rats tentés. Tas de riz tentant tenta tas de rats tentés, tas de rats tentés tâta tas de riz tentant."),
    a1: ph(35, "x", "Je veux et j'exige d'exquises excuses."),
    a2: ph(49, "y", "La vieille abeille sommeille sous une feuille ; l'écureuil veille au seuil.") },
  { // jour 11
    v1: ph(33, "p-l", "Étant sorti sans parapluie, il m'eût plus plu qu'il plût plus tôt."),
    v2: ph(10, "s-ch", "Ces cent six sachets si chers qu'Alix à Nice exprès, tout en le sachant, chez Chasachax, choisit, sont si chers chaque, si chers, qu'ils charment peu."),
    a1: ph(36, "p-s", "Poisson sans boisson est poison."),
    a2: ph(15, "x", "Le fisc fixe exprès chaque taxe excessive exclusivement au luxe et à l'exquis.") },
  { // jour 12
    v1: ph(46, "l-gr", "Quand Blanche branche la planche, la planche penche ; quand la planche penche, Blanche la débranche."),
    v2: ph(36, "p", "Petit pot de beurre, quand te dépetitpotdebeurreriseras-tu ? Je me dépetitpotdebeurreriserai quand tous les petits pots de beurre se dépetitpotdebeurreriseront."),
    a1: ph(3, "rt", "Mur gâté, trou s'y fit, rat s'y mit."),
    a2: ph(7, "pb", "Papa boit dans les pins. Papa peint dans les bois. Dans les bois, papa boit et peint.") },
  { // jour 13
    v1: ph(30, "n-ch", "Pie niche haut, oie niche bas. Où niche hibou ? Hibou niche ni haut ni bas."),
    v2: ph(6, "f-w", "Il était une fois une marchande de Foix qui vendait du foie dans la ville de Foix. Elle se dit : « Ma foi, c'est la dernière fois que je vends du foie dans la ville de Foix, car il fait trop froid. »"),
    a1: ph(20, "v-r", "Les vers verts levèrent le verre vert vers le ver vert."),
    a2: ph(16, "mn", "Mille millions de merveilleux musiciens murmurent des mélodies multiples et mirifiques.") },
  { // jour 14
    v1: ph(37, "t-u", "Tu t'entêtes à tout tenter, tu t'uses et tu te tues à tant t'entêter."),
    v2: ph(5, "gr", "Dis-moi gros gras grand grain d'orge, quand te dégros gras grand grain d'orgeras-tu ? Je me dégros gras grand grain d'orgerai quand tous les gros gras grands grains d'orge se dégros gras grand grain d'orgeront."),
    a1: ph(34, "j", "Juste juge, jugez Gilles, jeune et jaloux."),
    a2: ph(24, "s", "Si six cents scies scient six cents saucisses, six cent six scies scieront six cent six saucissons.") },
  { // jour 15
    v1: ph(25, "kr", "Le cricri de la crique crie son cri cru et critique, car il craint que l'escroc ne le croque et ne le craque."),
    v2: ph(39, "p-t", "Ah ! pourquoi, Pépita, sans répit m'épies-tu ? Dans le puits, Pépita, pourquoi te tapis-tu ? Tu m'épies sans pitié, c'est piteux de m'épier ; de m'épier, Pépita, ne peux-tu te passer ?"),
    a1: ph(44, "s-ch-j", "Seize jacinthes sèchent dans seize sachets sales."),
    a2: ph(17, "j-nd", "Dans la gendarmerie, quand un gendarme rit, tous les gendarmes rient dans la gendarmerie.") },
  { // jour 16
    v1: ph(44, "k-nas", "Le comte conte un conte en comptant ses comptes ; content de son conte, le comte est mécontent de ses comptes."),
    v2: ph(14, "k-r", "Quand un cordier cordant veut corder une corde, pour sa corde corder, trois cordons il accorde. Mais si l'un des cordons de la corde décorde, le cordon décordant fait décorder la corde."),
    a1: ph(46, "tr", "Trois petites truites non cuites, trois petites truites crues."),
    a2: ph(6, "ui", "Donnez-lui à minuit huit fruits cuits et si ces huit fruits cuits lui nuisent, donnez-lui huit fruits crus.") },
  { // jour 17
    v1: ph(3, "pb", "Papa boit dans les pins. Papa peint dans les bois. Dans les bois, papa boit et peint."),
    v2: ph(16, "p-nas", "J'ai un point dans mon pourpoint qui me pique et qui me pointe, si je savais celui qui a mis ce point dans mon pourpoint qui me pique et qui me pointe, je lui mettrais un point dans son pourpoint qui le pique et qui le pointe."),
    a1: ph(19, "v-r", "Ce ver vert sévère sait verser ses verres verts."),
    a2: ph(10, "vl", "La cavale au Valaque avala l'eau du lac et l'eau du lac lava la cavale au Valaque.") },
  { // jour 18
    v1: ph(28, "t-l", "Tes laitues naissent-elles ? Oui, mes laitues naissent. Si tes laitues naissent, mes laitues naîtront."),
    v2: ph(19, "t-r", "Si la cathédrale se décathédralisait, comment la recathédraliserait-on, la cathédrale ? On la recathédraliserait comme on l'a décathédralisée, la cathédrale."),
    a1: ph(18, "td", "Je dis que tu l'as dit à Didi ce que j'ai dit jeudi."),
    a2: ph(8, "s", "Ciel si c'est cinq sous ces six ou sept saucissons-ci, c'est cent cinq sous ces cent sept saucissons aussi.") },
  { // jour 19
    v1: ph(42, "j-r", "Un généreux déjeuner régénérerait des généraux dégénérés."),
    v2: ph(11, "p", "Dis-moi, petite pomme, quand te dépetitepommeras-tu ? Je me dépetitepommerai quand toutes les petites pommes se dépetitepommeront. Or, comme toutes les petites pommes ne se dépetitepommeront jamais, petite pomme ne se dépetitepommera jamais."),
    a1: ph(41, "kr", "Quatre coquets coqs croquaient quatre croquantes coquilles."),
    a2: ph(12, "rt", "Rat vit rôt, rôt tenta rat, rat mit patte à rôt, rôt brûla pattes à rat, rat secoua pattes et quitta rôt.") },
  { // jour 20
    v1: ph(31, "s", "Si ces six sangsues sont sur son sein sans sucer son sang, ces six sangsues sont sans succès."),
    v2: ph(4, "p", "Un pêcheur prépare pitance, plaid, pliant, pipe, parapluie, prend panier percé pour ne pas perdre petits poissons, place dans poche petit pot parfaite piquette, puis part pédestrement pêcher pendant période permise par police."),
    a1: ph(47, "s", "Pour qui sont ces serpents qui sifflent sur vos têtes ?"),
    a2: ph(26, "t-d", "Mon thé a-t-il ôté ta toux ? Oui, ton thé a ôté ma toux ! Ma toux a été ôtée par ton thé !") },
  { // jour 21
    v1: ph(32, "l", "Lulu lit la lettre lue à Lili, et Lola alla à Lille où Lala lie le lilas."),
    v2: ph(21, "s", "« Bonjour, madame Sans-Souci. Combien sont ces six saucissons-ci, et combien sont ces six saucissons-là ? » « Six sous, madame, sont ces six saucissons-ci, et six sous aussi sont ces six saucissons-là. »"),
    a1: ph(4, "gr", "Un dragon gradé dégrade un gradé dragon."),
    a2: ph(28, "s-l", "La sole a salé son lit mais la mer a lavé le lit que la sole a salé et la sole rissole dans la casserole.") },
  { // jour 22
    v1: ph(34, "l-m", "Gall, amant de la reine, alla, tour magnanime, galamment de l'arène à la tour Magne, à Nîmes."),
    v2: ph(17, "r-k", "Si l'Américain se désaméricanisait, comment le réaméricaniserions-nous, l'Américain ? On le réaméricaniserait comme on l'a désaméricanisé, l'Américain."),
    a1: ph(11, "s-ch", "Les chemises de l'archiduchesse sont-elles sèches, archi-sèches ?"),
    a2: ph(27, "s-ch", "Un chasseur sachant chasser sans son chien de chasse est un bon chasseur. Un bon chasseur est un chasseur sachant chasser sans son chien de chasse.") },
  { // jour 23
    v1: ph(43, "s", "Un sot, un seau à la main et un sceau sous le bras, fait un saut : le sot, le seau et le sceau tombent sur le dos."),
    v2: ph(2, "k-t", "Madame Coutufon dit à madame Foncoutu : « Bonjour, madame Foncoutu ; y a-t-il beaucoup de Foncoutus à Coutufon ? » « Il y a autant de Foncoutus à Coutufon qu'il y a de Coutufons à Foncoutu. »"),
    a1: ph(22, "s", "L'assassin sur son sein suçait son sang sans cesse."),
    a2: ph(25, "t-d", "Tatie, ton thé t'a-t-il ôté ta toux tenace, disait la tortue au tatou. Mais pas du tout, dit le tatou. Je tousse tant que l'on m'entend de Tahiti à Tombouctou.") },
  { // jour 24
    v1: ph(47, "s-t", "Trois statisticiens stricts estiment six cents statistiques sans se tromper de système statistique."),
    v2: ph(9, "j-nas", "Un ange qui songeait à changer son visage pour donner le change, se vit si changé, que loin de louanger ce changement, il jugea que tous les autres anges jugeraient que jamais ange ainsi changé ne rechangerait jamais, et jamais plus ange ne songea à se changer."),
    a1: ph(29, "tr", "Trois tortues trottaient sur un trottoir très étroit."),
    a2: ph(14, "p", "Un pêcheur prépare pitance, plaid, pliant, pipe, parapluie, prend panier percé pour ne pas perdre petits poissons, place dans poche petit pot parfaite piquette, puis part pédestrement pêcher pendant période permise par police.") },
  { // jour 25
    v1: ph(48, "gr", "Greg grimpe la grille grise, Chris glisse sur la crique grise ; Greg agrippe Chris, la grille craque et la crique crisse."),
    v2: ph(8, "r-d", "Grand doreur quand redoreras-tu sûrement et d'un goût rare mes trente-trois ou trente-quatre grandes cuillers d'or trop argentées ? Je redorerai sûrement et d'un goût rare les trente-trois ou trente-quatre grandes cuillers d'or trop argentées, quand j'aurai redoré sûrement et d'un goût rare les trente-trois ou trente-quatre autres grandes cuillers d'or trop argentées."),
    a1: ph(37, "k-t", "Écartons ton carton, car ton carton nous gêne."),
    a2: ph(9, "k-t", "Madame Coutufon dit à madame Foncoutu : « Bonjour, madame Foncoutu ; y a-t-il beaucoup de Foncoutus à Coutufon ? » « Il y a autant de Foncoutus à Coutufon qu'il y a de Coutufons à Foncoutu. »") }
];
// Titre d'un jour (liste des séances) : ses sons à soigner, sans répétition.
const titreJourArt = n => [...new Set(["v1", "v2", "a1", "a2"].map(p => JOURS_ARTICULATION[n - 1][p].nomSons))].join(" · ");
