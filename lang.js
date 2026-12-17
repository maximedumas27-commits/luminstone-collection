/* LuminStone — sélecteur de langue FR / EN
   Le site est une application React compilée : ce script traduit l'affichage
   à la volée (textes, alt, aria-label, titre, méta, lien mail) à partir du
   dictionnaire ci-dessous. Le français reste la langue d'origine.
   Choix mémorisé dans le navigateur ; ?lang=en force l'anglais. */
(function () {
  'use strict';

  var STORE = 'luminstone-lang';
  var EN = {
    /* Navigation */
    'Références': 'References', 'Lumières': 'Lights', 'Galerie': 'Gallery', 'Créations': 'Creations',
    'Verre': 'Glass', 'Manufacture': 'Manufacture', 'Univers': 'Universe', 'Matières': 'Materials',
    'Contact': 'Contact',

    /* Hero */
    'Collection Signature': 'Signature Collection',
    'La lumière, taillée': 'Light, carved',
    'dans la pierre.': 'into stone.',
    'Pierre naturelle rétroéclairée & phosphorescente — dessinée, fabriquée et posée sur mesure pour les palaces, hôtels, villas et yachts les plus exigeants.':
      'Natural stone, backlit and phosphorescent — designed, crafted and installed to measure for the most demanding palaces, hotels, villas and yachts.',
    'Recevoir une étude confidentielle': 'Request a confidential study',
    'Voir nos références': 'See our references',
    'Défiler': 'Scroll',

    /* Références */
    'Ils nous ont confié la lumière': 'They entrusted us with their light',
    'Flagship store': 'Flagship store',
    'Flagship — façade': 'Flagship — façade',
    'Tachkent': 'Tashkent',
    'Centre culturel': 'Cultural center',
    'Hôtels d\'exception': 'Exceptional hotels',
    'Résidences privées': 'Private residences',
    'Asie · Moyen-Orient · Europe': 'Asia · Middle East · Europe',
    'Références mondiales': 'Global references',
    'La confiance des lieux les plus exigeants.': 'Trusted by the most demanding venues.',
    'Flagships de maisons mondiales, lieux de culture, résidences privées : nos réalisations se visitent plus qu\'elles ne se racontent — la discrétion fait partie du contrat.':
      'Flagships of global houses, cultural venues, private residences: our work is better visited than described — discretion is part of the contract.',
    'Flagship Apple': 'Apple Flagship',
    'Murs intégralement rétroéclairés': 'Fully backlit walls',
    'Des parois de pierre luminescente sur toute la hauteur du volume : une lumière parfaitement homogène, du sol au plafond, au service d\'une architecture devenue icône.':
      'Luminous stone walls across the full height of the space: perfectly even light, from floor to ceiling, in service of an architecture that has become an icon.',
    'Flagship Hermès': 'Hermès Flagship',
    'Une façade en pierre luminescente': 'A luminous stone façade',
    'La nuit venue, la façade s\'illumine de l\'intérieur : la pierre diffuse une lueur chaude qui signe l\'adresse sur toute la rue.':
      'When night falls, the façade lights up from within: the stone casts a warm glow that signs the address along the whole street.',
    'Hall de prestige · visualisation': 'Prestige lobby · visualization',
    'Hall de prestige': 'Prestige lobby',
    'Un hall qui s\'illumine sous les pas': 'A lobby that lights up underfoot',
    'Comptoir d\'accueil et sol en onyx turquoise et doré rétroéclairé : la lumière court du seuil jusqu\'à la réception.':
      'Reception desk and floor in backlit turquoise and gold onyx: light runs from the threshold to the front desk.',

    /* Deux lumières */
    'Deux lumières, une seule maison': 'Two lights, one house',
    'Le jour, elle se charge.': 'By day, it charges.',
    'La nuit, elle s\'illumine.': 'By night, it lights up.',
    'LuminStone maîtrise les deux lumières de la pierre : rétroéclairée, elle s\'allume sur commande ; phosphorescente, elle restitue la nuit la lumière du jour. Les deux se combinent sur un même projet, avec un seul interlocuteur.':
      'LuminStone masters both lights of stone: backlit, it switches on at will; phosphorescent, it gives back at night the light of day. The two can be combined on a single project, with a single point of contact.',
    'Jour': 'Day', 'Nuit': 'Night',
    'jour': 'day', 'nuit': 'night',
    'Glissez le curseur : la même pierre, de jour puis à la nuit tombée · visualisations':
      'Drag the slider: the same stone, by day and then at nightfall · visualizations',
    'Une scène,': 'One scene,',
    'trois lumières.': 'three lights.',
    'Le même lieu en plein jour, puis la nuit avec la pierre rétroéclairée ou phosphorescente. Choisissez votre lumière.':
      'The same place in full daylight, then at night with backlit or phosphorescent stone. Choose your light.',
    'Nuit · rétroéclairée': 'Night · backlit',
    'Nuit · phosphorescente': 'Night · phosphorescent',
    'nuit · rétroéclairée': 'night · backlit',
    'nuit · phosphorescente': 'night · phosphorescent',
    'Chalet d\'altitude': 'Alpine chalet',
    '· visualisation': '· visualization',
    'Villa en Provence': 'Villa in Provence',
    'Rétroéclairée': 'Backlit',
    'La lumière sur commande': 'Light on demand',
    'Un éclairage intégré derrière la pierre fait apparaître ses veines et sa profondeur : murs, comptoirs, façades et colonnes s\'allument à la demande.':
      'Lighting built in behind the stone reveals its veins and depth: walls, counters, façades and columns light up on demand.',
    'Réceptions · bars · façades · salles de bain': 'Receptions · bars · façades · bathrooms',
    'Phosphorescente': 'Phosphorescent',
    'La lumière sans électricité': 'Light without electricity',
    'La pierre se charge à la lumière du jour et la restitue seule à la nuit tombée. Aucun câble, aucune alimentation : la matière elle-même devient source.':
      'The stone charges in daylight and gives it back on its own at nightfall. No cables, no power supply: the material itself becomes the source.',
    'Sols · escaliers · piscines · mobilier · extérieurs': 'Floors · staircases · pools · furniture · outdoor',
    '« Au coucher du soleil, la piscine prend le relais de la lumière. »': '“At sunset, the pool takes over from the light.”',
    'Une même villa, du plein jour à la nuit : la pierre phosphorescente s\'illumine seule · visualisation':
      'The same villa, from broad daylight to night: the phosphorescent stone lights up on its own · visualization',
    'Comptoir d\'accueil phosphorescent': 'Phosphorescent reception desk',
    'Table et mur de salon phosphorescents': 'Phosphorescent lounge table and wall',
    'Sol de séjour phosphorescent': 'Phosphorescent living room floor',

    /* Galerie */
    'Galerie immersive': 'Immersive gallery',
    'Chaque pierre est un paysage.': 'Every stone is a landscape.',
    'Réalisations photographiées sur site, en atelier et chez nos clients — villas, hôtels, spas, résidences privées.':
      'Projects photographed on site, in the workshop and at our clients\' — villas, hotels, spas, private residences.',
    'Escalier spirale — lapis rétroéclairé': 'Spiral staircase — backlit lapis',
    'Restaurant — mur d\'agate bleue · visualisation d\'ambiance': 'Restaurant — blue agate wall · mood visualization',
    'Cristaux — visualisation d\'ambiance': 'Crystals — mood visualization',
    'Bar en arche — cave rétroéclairée': 'Arched bar — backlit cellar',
    'Salle de bain — onyx blanc': 'Bathroom — white onyx',
    'Portes monumentales — onyx rétroéclairé · visualisation d\'ambiance': 'Monumental doors — backlit onyx · mood visualization',
    'Mur console — onyx doré': 'Console wall — golden onyx',
    'Îlot de bar — onyx ambré': 'Bar island — amber onyx',
    'Spirale blanche — cristal': 'White spiral — crystal',
    'Spa de jade — visualisation d\'ambiance': 'Jade spa — mood visualization',
    'Bar de réception — onyx miel': 'Reception bar — honey onyx',
    'Bar rooftop — visualisation d\'ambiance': 'Rooftop bar — mood visualization',

    /* Créations */
    'Créations signature': 'Signature creations',
    'Quatre territoires d\'exception.': 'Four exceptional territories.',
    'Réceptions & bars monumentaux': 'Monumental receptions & bars',
    'Comptoirs sculptés dans des blocs uniques, arcs rétroéclairés, murs d\'accueil en onyx — la première impression est définitive.':
      'Counters sculpted from single blocks, backlit arches, onyx welcome walls — the first impression is final.',
    'Escaliers cathédrales': 'Cathedral staircases',
    'Marches de lumière suspendues dans le vide. Spirales, volées incurvées, nez de marche lumineux : l\'escalier devient l\'âme du lieu.':
      'Steps of light suspended in the void. Spirals, curved flights, illuminated stair nosings: the staircase becomes the soul of the place.',
    'Piscines de palace': 'Palace pools',
    'Bassins, margelles et plages qui s\'illuminent à la tombée du jour : l\'eau devient lumière, le jardin devient scène.':
      'Basins, coping and pool decks that light up at dusk: water becomes light, the garden becomes a stage.',
    'Tables & mobilier lumineux': 'Luminous tables & furniture',
    'Cuisines, îlots, tables de réception et vasques : des pièces uniques où la pierre dessine ses propres constellations lumineuses.':
      'Kitchens, islands, reception tables and basins: unique pieces where the stone draws its own constellations of light.',
    '« La pierre n\'éclaire pas la pièce — elle la devient. »': '“The stone does not light the room — it becomes it.”',

    /* Verre */
    'Nouvelle signature · Le verre': 'New signature · Glass',
    'Le verre, sculpté': 'Glass, sculpted',
    'comme de l\'eau.': 'like water.',
    'Au-delà de la pierre, LuminStone signe des pièces en verre sculpté : îlots de bar, tables de réception, mobilier et objets d\'art d\'une transparence de glace, dessinés sur mesure pour les lieux qui veulent ce que personne d\'autre n\'a.':
      'Beyond stone, LuminStone signs pieces in sculpted glass: bar islands, reception tables, furniture and art objects with the transparency of ice, designed to measure for venues that want what no one else has.',
    'Îlot de bar': 'Bar island',
    'Un bloc de glace qui ne fond jamais.': 'A block of ice that never melts.',
    'Table de réception et sièges sculptés': 'Reception table and sculpted seating',
    'Piano à queue en verre sculpté': 'Sculpted glass grand piano',
    'Plateau de glace, chant brut': 'Ice tabletop, raw edge',
    'Salle à manger — ensemble sur mesure': 'Dining room — bespoke set',
    'Pièces uniques': 'Unique pieces',
    'Chaque table, comptoir ou sculpture est dessiné pour un lieu et n\'est jamais reproduit.':
      'Every table, counter or sculpture is designed for one place and never reproduced.',
    'La transparence de la glace': 'The transparency of ice',
    'Reliefs, ondes et chants bruts : la lumière traverse la matière et la fait vibrer.':
      'Reliefs, ripples and raw edges: light passes through the material and makes it vibrate.',
    'Pierre & verre, une seule maison': 'Stone & glass, one house',
    'Le verre dialogue avec la pierre rétroéclairée ou phosphorescente, sur un même projet.':
      'Glass converses with backlit or phosphorescent stone, on a single project.',

    /* La Maison */
    'La Maison': 'The House',
    'Des ateliers dédiés aux formes que personne n\'ose.': 'Workshops devoted to the forms no one dares.',
    'Dômes, arcs, colonnes, mihrab, escalier suspendu : nos ateliers partenaires taillent la pierre translucide dans les géométries les plus complexes, puis l\'acheminent et la posent partout dans le monde. Douane, livraison sur site, coordination locale — la logistique internationale est maîtrisée de bout en bout.':
      'Domes, arches, columns, mihrab, suspended staircase: our partner workshops cut translucent stone in the most complex geometries, then ship and install it anywhere in the world. Customs, on-site delivery, local coordination — international logistics are mastered end to end.',
    'ans d\'excellence': 'years of excellence',
    'continents — Asie, Moyen-Orient, Europe': 'continents — Asia, Middle East, Europe',
    'Un': 'One',
    'interlocuteur unique, de la conception à la pose': 'single point of contact, from design to installation',
    'Zéro': 'Zero',
    'série — production confidentielle, jamais répétée': 'series — confidential production, never repeated',

    /* Manufacture */
    'La manufacture': 'The manufacture',
    'Là où la pierre apprend la lumière.': 'Where stone learns light.',
    'Sélection, découpe, assemblage, contrôle lumineux : nos ateliers partenaires taillent la pierre translucide dans les géométries les plus complexes, avant de l\'acheminer partout dans le monde.':
      'Selection, cutting, assembly, light control: our partner workshops cut translucent stone in the most complex geometries, before shipping it around the world.',
    '« La précision de la machine, la patience de l\'artisan. »': '“The precision of the machine, the patience of the craftsman.”',
    'Sculpture numérique 5 axes': '5-axis digital sculpting',
    'Découpe de précision': 'Precision cutting',
    'Façonnage des volumes': 'Shaping of volumes',
    'L\'atelier': 'The workshop',
    'Contrôle lumineux': 'Light control',
    'Onyx vert rétroéclairé — diptyque en miroir': 'Backlit green onyx — mirrored diptych',
    'Agate rétroéclairée': 'Backlit agate',
    'Sélection des blocs': 'Block selection',
    'Lecture du veinage et de la translucidité, bloc par bloc.': 'Reading the veining and translucency, block by block.',
    'Découpe & façonnage': 'Cutting & shaping',
    'Courbes, dômes, arcs, porte-à-faux : dessinés au millimètre.': 'Curves, domes, arches, cantilevers: drawn to the millimeter.',
    'La pièce est révélée à la lumière avant de quitter l\'atelier.': 'The piece is revealed in the light before leaving the workshop.',
    'Logistique export': 'Export logistics',
    'Douane, livraison sur site, coordination locale.': 'Customs, on-site delivery, local coordination.',

    /* Univers */
    'Univers de réalisations': 'A universe of projects',
    'Partout où il y a de la pierre, il peut y avoir de la lumière.': 'Wherever there is stone, there can be light.',
    'Piscines, héliports, garages de collection, sculptures… : nos matériaux luminescents et phosphorescents s\'invitent dans tous les univers, intérieurs comme extérieurs.':
      'Pools, helipads, collection garages, sculptures…: our luminescent and phosphorescent materials fit every universe, indoors and out.',
    'Piscine de palace': 'Palace pool',
    'Piscine rooftop': 'Rooftop pool',
    'Piscine mosaïque luminescente': 'Luminescent mosaic pool',
    'Garage de collection': 'Collection garage',
    'Héliport': 'Helipad',
    'Brasero phosphorescent': 'Phosphorescent fire bowl',
    'Allée luminescente': 'Luminescent pathway',
    'Route luminescente': 'Luminescent road',
    'Escalier phosphorescent': 'Phosphorescent staircase',
    'Terrasse': 'Terrace',
    'Façade d\'hôtel': 'Hotel façade',
    'Salle de bain': 'Bathroom',
    'Cuisine': 'Kitchen',
    'Entrée de domaine': 'Estate entrance',

    /* Savoir-faire */
    'Savoir-faire bout-en-bout': 'End-to-end expertise',
    'Un seul interlocuteur, du croquis à la dernière marche.': 'One point of contact, from the sketch to the last step.',
    'Conception & dessin d\'atelier': 'Design & shop drawings',
    'Relevés, rendus, dessins d\'exécution : chaque pièce est dessinée au millimètre, en lien direct avec l\'architecte et le décorateur.':
      'Surveys, renderings, execution drawings: every piece is drawn to the millimeter, in direct liaison with the architect and the decorator.',
    'Sélection des blocs & translucidité': 'Block selection & translucency',
    'Choix des blocs à la carrière, lecture du veinage, cartographie de la translucidité pour composer le futur tableau lumineux.':
      'Blocks chosen at the quarry, veining read, translucency mapped to compose the future luminous canvas.',
    'Fabrication & polymérisation': 'Fabrication & polymerization',
    'Taille, lamellation, composite de renfort et polymérisation : la pierre devient structure — courbes, dômes et porte-à-faux compris.':
      'Cutting, lamination, reinforcing composite and polymerization: the stone becomes structure — curves, domes and cantilevers included.',
    'Pose & logistique internationale': 'Installation & international logistics',
    'Zones sensibles maîtrisées : douanes, livraison sur site, coordination avec les équipes locales, réglages lumineux in situ.':
      'Sensitive areas under control: customs, on-site delivery, coordination with local teams, lighting adjustments in situ.',

    /* Matières */
    'Matières & gamme chromatique': 'Materials & color range',
    'Des pierres qui portent': 'Stones that carry',
    'leur propre lumière.': 'their own light.',
    'Chaque bloc est sélectionné pour sa translucidité et son caractère. Rétroéclairée, la matière révèle des paysages que la pierre gardait depuis des millions d\'années.':
      'Each block is selected for its translucency and character. Backlit, the material reveals landscapes the stone has kept for millions of years.',
    'Pierre signature': 'Signature stone',
    'Onyx de Feu': 'Fire Onyx',
    'Coulées incandescentes, braises figées dans la lumière.': 'Incandescent flows, embers frozen in light.',
    'Sodalite Abysse': 'Abyss Sodalite',
    'Le bleu profond d\'un fond marin, en pleine lumière.': 'The deep blue of the sea floor, in full light.',
    'Huit lumières, une matière.': 'Eight lights, one material.',
    'Chaque pierre décline sa propre lumière, du plus discret au plus spectaculaire.':
      'Each stone expresses its own light, from the most discreet to the most spectacular.',
    'Éclairage intégré derrière la pierre : la lumière traverse la matière, à la demande.':
      'Lighting built in behind the stone: light passes through the material, on demand.',
    'La pierre se charge le jour et s\'illumine seule à la nuit tombée, sans électricité.':
      'The stone charges by day and lights up on its own at nightfall, without electricity.',
    'Naturel Ivoire': 'Natural Ivory', 'Feu': 'Fire', 'Ambre': 'Amber', 'Solaire': 'Solar', 'Abysse': 'Abyss',

    /* Contact & pied de page */
    'Projet sur mesure': 'Bespoke project',
    'Donnons corps': 'Let\'s give form',
    'à votre lumière.': 'to your light.',
    'Villa, palace, hôtel, yacht : parlez-nous du lieu, nous dessinons la pierre.':
      'Villa, palace, hotel, yacht: tell us about the place, we\'ll design the stone.',
    'Pièce unique, jamais répétée': 'Unique piece, never repeated',
    'Un interlocuteur, du dessin à la pose': 'One point of contact, from design to installation',
    'Étude confidentielle, sans engagement': 'Confidential study, no obligation',
    'LuminStone — Pierre luminescente d\'exception': 'LuminStone — Exceptional luminescent stone',
    'Certaines mises en scène sont des visualisations artistiques. Réalisations photographiées issues de notre réseau d\'ateliers partenaires.':
      'Some scenes are artistic visualizations. Photographed projects come from our network of partner workshops.',
    'Étude confidentielle': 'Confidential study',

    /* Libellés d'accessibilité (alt / aria-label) */
    'Sculptures et murs de pierre naturelle rétroéclairée': 'Sculptures and walls of backlit natural stone',
    'Comparateur jour / nuit': 'Day / night comparison',
    'Lumière': 'Light',
    'Piscine à débordement et plage en onyx face à la mer': 'Infinity pool and onyx deck facing the sea',
    'nuit, pierres phosphorescentes': 'night, phosphorescent stones',
    'Escalier et mur d\'onyx vert dans un hall d\'hôtel': 'Staircase and green onyx wall in a hotel lobby',
    'Chalet alpin, sol de pierre': 'Alpine chalet, stone floor',
    'Villa provençale, plage de piscine en onyx': 'Provençal villa, onyx pool deck',
    'Grande dalle rétroéclairée en atelier': 'Large backlit slab in the workshop',
    'Îlot de bar et tabourets en verre sculpté': 'Sculpted glass bar island and stools',
    'Panneau Naturel Ivoire': 'Natural Ivory panel',
    'Panneau Feu': 'Fire panel', 'Panneau Ambre': 'Amber panel', 'Panneau Turquoise': 'Turquoise panel',
    'Panneau Solaire': 'Solar panel', 'Panneau Jade': 'Jade panel', 'Panneau Azur': 'Azure panel',
    'Panneau Abysse': 'Abyss panel',
    'pierre rétroéclairée, éteinte puis allumée': 'backlit stone, off then on',
    'pierre phosphorescente, éteinte puis allumée': 'phosphorescent stone, off then on',
    'Onyx de Feu — Coulées incandescentes, braises figées dans la lumière.': 'Fire Onyx — Incandescent flows, embers frozen in light.',
    'Sodalite Abysse — Le bleu profond d\'un fond marin, en pleine lumière.': 'Abyss Sodalite — The deep blue of the sea floor, in full light.',

    /* Titre et méta */
    'LuminStone — Collection Signature': 'LuminStone — Signature Collection',
    'LuminStone — La lumière, taillée dans la pierre': 'LuminStone — Light, carved into stone',
    'LuminStone — pierre naturelle rétroéclairée et phosphorescente, dessinée, fabriquée et posée sur mesure pour palaces, hôtels, villas et yachts. Étude confidentielle, sans engagement.':
      'LuminStone — backlit and phosphorescent natural stone, designed, crafted and installed to measure for palaces, hotels, villas and yachts. Confidential study, no obligation.',
    'Pierre naturelle rétroéclairée et phosphorescente, sur mesure pour lieux d\'exception.':
      'Backlit and phosphorescent natural stone, made to measure for exceptional venues.'
  };

  var MAIL_FR = 'subject=%C3%89tude%20confidentielle%20%E2%80%94%20projet%20LuminStone';
  var MAIL_EN = 'subject=Confidential%20study%20%E2%80%94%20LuminStone%20project';

  /* Traduction d'une chaîne : correspondance exacte, sinon découpage sur « — » puis « · ». */
  function translate(s) {
    if (EN.hasOwnProperty(s)) return EN[s];
    var parts = s.split(' — ');
    if (parts.length > 1) {
      var hit = false, out = parts.map(function (p) {
        var t = translatePart(p);
        if (t !== null) hit = true;
        return t === null ? p : t;
      });
      return hit ? out.join(' — ') : null;
    }
    return translatePart(s);
  }
  function translatePart(s) {
    if (EN.hasOwnProperty(s)) return EN[s];
    var parts = s.split(' · ');
    if (parts.length < 2) return null;
    var hit = false, out = parts.map(function (p) {
      if (EN.hasOwnProperty(p)) { hit = true; return EN[p]; }
      return p;
    });
    return hit ? out.join(' · ') : null;
  }

  var lang = 'fr';
  var textState = new WeakMap();   // nœud texte -> { fr, en }
  var attrState = new WeakMap();   // élément -> { attr: { fr, en } }
  var ATTRS = ['alt', 'aria-label', 'title'];
  var busy = false;

  function setText(node) {
    var v = node.nodeValue;
    var st = textState.get(node);
    if (st && v === st.en) { if (lang === 'fr') { node.nodeValue = st.fr; } return; }
    if (lang !== 'en') return;
    var core = v.trim();
    if (!core) return;
    var t = translate(core);
    if (t === null) return;
    var en = v.replace(core, t);
    textState.set(node, { fr: v, en: en });
    node.nodeValue = en;
  }

  function setAttrs(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i], v = el.getAttribute(a);
      if (v === null) continue;
      var map = attrState.get(el) || {}, st = map[a];
      if (st && v === st.en) { if (lang === 'fr') el.setAttribute(a, st.fr); continue; }
      if (lang !== 'en') continue;
      var t = translate(v.trim());
      if (t === null) continue;
      map[a] = { fr: v, en: t };
      attrState.set(el, map);
      el.setAttribute(a, t);
    }
    if (el.tagName === 'A') {
      var h = el.getAttribute('href') || '';
      if (lang === 'en' && h.indexOf(MAIL_FR) > -1) el.setAttribute('href', h.replace(MAIL_FR, MAIL_EN));
      else if (lang === 'fr' && h.indexOf(MAIL_EN) > -1) el.setAttribute('href', h.replace(MAIL_EN, MAIL_FR));
    }
  }

  function walk(root) {
    if (root.nodeType === 3) { setText(root); return; }
    if (root.nodeType !== 1) return;
    if (root.id === 'ls-lang') return;
    setAttrs(root);
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        return n.nodeType === 1 && n.id === 'ls-lang' ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    var n;
    while ((n = tw.nextNode())) {
      if (n.nodeType === 3) setText(n); else setAttrs(n);
    }
  }

  /* Titre de l'onglet + méta pour le partage */
  var META = [
    ['meta[name="description"]', 'content'],
    ['meta[property="og:title"]', 'content'],
    ['meta[property="og:description"]', 'content']
  ];
  var metaFr = {};
  function applyHead() {
    document.documentElement.lang = lang;
    if (!('title' in metaFr)) metaFr.title = document.title;
    document.title = lang === 'en' ? (translate(metaFr.title) || metaFr.title) : metaFr.title;
    META.forEach(function (m, i) {
      var el = document.querySelector(m[0]);
      if (!el) return;
      if (!(i in metaFr)) metaFr[i] = el.getAttribute(m[1]);
      var fr = metaFr[i];
      el.setAttribute(m[1], lang === 'en' ? (translate(fr) || fr) : fr);
    });
  }

  /* Sélecteur FR | EN, inséré dans la barre du haut */
  var CSS =
    '#ls-lang{display:inline-flex;align-items:center;gap:.5rem;margin-left:1.25rem;font:300 11px/1 Inter,system-ui,sans-serif;letter-spacing:.22em;text-transform:uppercase;white-space:nowrap}' +
    '#ls-lang button{all:unset;cursor:pointer;padding:.45rem .15rem;color:rgba(244,240,232,.55);transition:color .2s;font:inherit;letter-spacing:inherit;text-transform:inherit}' +
    '#ls-lang button:hover{color:#d4af7a}' +
    '#ls-lang button:focus-visible{outline:1px solid #d4af7a;outline-offset:3px;border-radius:2px}' +
    '#ls-lang button[aria-pressed="true"]{color:#d4af7a;font-weight:500}' +
    '#ls-lang i{display:block;width:1px;height:11px;background:rgba(244,240,232,.3)}' +
    '@media(min-width:1024px){header nav>:nth-child(2){margin-left:auto}}' +
    '@media(max-width:1023px){header nav>a[href="#contact"]{margin-left:auto}#ls-lang{margin-left:.9rem;gap:.35rem;letter-spacing:.16em}}';

  function buildSwitch() {
    var box = document.createElement('div');
    box.id = 'ls-lang';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Langue / Language');
    box.innerHTML =
      '<button type="button" data-l="fr" lang="fr" aria-label="Français">FR</button><i aria-hidden="true"></i>' +
      '<button type="button" data-l="en" lang="en" aria-label="English">EN</button>';
    box.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('button[data-l]');
      if (b) setLang(b.getAttribute('data-l'), true);
    });
    return box;
  }

  function syncButtons() {
    var box = document.getElementById('ls-lang');
    if (!box) return;
    box.querySelectorAll('button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-l') === lang ? 'true' : 'false');
    });
  }

  function ensureSwitch() {
    if (document.getElementById('ls-lang')) return;
    var nav = document.querySelector('header nav');
    if (!nav) return;
    nav.appendChild(buildSwitch());
    syncButtons();
  }

  function run(fn) {
    if (busy) return;
    busy = true;
    try { fn(); } finally { busy = false; observer.takeRecords(); }
  }

  function setLang(l, save) {
    lang = l === 'en' ? 'en' : 'fr';
    if (save) { try { localStorage.setItem(STORE, lang); } catch (e) {} }
    run(function () {
      applyHead();
      if (document.body) walk(document.body);
      syncButtons();
    });
  }

  var observer = new MutationObserver(function (muts) {
    if (busy) return;
    run(function () {
      ensureSwitch();
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.type === 'childList') {
          for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
        } else if (m.type === 'characterData') {
          setText(m.target);
        } else if (m.type === 'attributes') {
          setAttrs(m.target);
        }
      }
    });
  });

  var st = document.createElement('style');
  st.textContent = CSS;
  document.head.appendChild(st);

  var wanted = null;
  try { wanted = new URLSearchParams(location.search).get('lang'); } catch (e) {}
  if (wanted !== 'en' && wanted !== 'fr') {
    try { wanted = localStorage.getItem(STORE); } catch (e) {}
  }
  lang = wanted === 'en' ? 'en' : 'fr';

  observer.observe(document.documentElement, {
    childList: true, subtree: true, characterData: true,
    attributes: true, attributeFilter: ATTRS.concat(['href'])
  });

  function init() {
    run(function () {
      ensureSwitch();
      applyHead();
      if (document.body) walk(document.body);
      syncButtons();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  window.luminstoneSetLang = function (l) { setLang(l, true); };
})();
