window.PROJECT_DATA = {
  meta: {
    title: "Rénovation du sous-sol",
    subtitle: "Plan de travaux, achats et surveillance",
    dataUpdated: "12 juillet 2026",
    siteUpdated: "15 juillet 2026",
    version: 2,
    schemaVersion: 1,
    revision: 2026071201
  },

  statusLabels: {
    confirmed: "Retenu",
    probable: "Probable",
    verify: "À vérifier",
    warning: "Écart assumé",
    avoid: "À éviter"
  },

  rooms: [
    {
      id: "salon",
      code: "SS-PRI",
      name: "Pièce principale / salon",
      shortName: "Salon",
      status: "confirmed",
      summary: "Solution mince prioritaire à cause de la faible hauteur : préparation locale, DPM continu puis SPC rigide clipsable.",
      facts: [
        "DPM/PE 300–500 µm préféré, lés recouverts et scotchés, remontées périphériques.",
        "SPC à sous-couche intégrée seulement après contrôle de la planéité et des seuils.",
        "Finitions périphériques démontables pour surveiller les rives le premier hiver."
      ],
      cautions: [
        "Le DPM ne supprime pas l’humidité : il peut reporter le flux vers les murs.",
        "Pas de XPS 30 mm, hérisson, chape lourde ou ragréage généralisé à ce stade."
      ]
    },
    {
      id: "dressing",
      code: "SS-DRE",
      name: "Dressing",
      shortName: "Dressing",
      status: "confirmed",
      summary: "DPM + SPC au sol, contre-cloison hydrofuge avec lame d’air continue de 4–5 cm et extraction haute Ø80.",
      facts: [
        "Chemin d’air : pièce → sous le dressing sur plots → grilles basses → lame → extraction haute.",
        "Dressing visuellement contre le placo, mais sur pieds/plots avec circulation sous la plinthe.",
        "Plafond démontable T24 en trame 600 × 600 avec dalles laine de roche et LED.",
        "Fenêtre GoodHome 65 × 48 cm en applique ; placo à fleur et petite cornière PVC collée.",
        "Radiateur à eau déplacé sur le mur droit ; modèle vertical étroit préféré."
      ],
      cautions: [
        "Tester chaque grille à la fumée avant de fermer le dernier panneau.",
        "Pas de DELTA intérieur dans le montage actif ; le rouleau DELTA-MS reste stocké en recours."
      ]
    },
    {
      id: "chambre",
      code: "SS-CHB",
      name: "Chambre",
      shortName: "Chambre",
      status: "confirmed",
      summary: "Même complexe que le dressing : DPM + SPC, placo hydro et lame ventilée continue de 4–5 cm.",
      facts: [
        "Entrées basses dans le placo et aspiration haute raccordée au plan VMC définitif.",
        "Conserver l’entrée d’air neuf et le passage sous la porte pour le balayage normal de la pièce.",
        "Employer les mêmes références de DPM et SPC que le dressing pour simplifier les raccords."
      ],
      cautions: [
        "Pas de XPS 30 mm ni de membrane DELTA intérieure.",
        "Ne pas fermer avant essais fumée, photos de la remontée DPM et accès à la bouche haute."
      ]
    },
    {
      id: "circulation",
      code: "SS-CIR",
      name: "Circulation",
      shortName: "Circulation",
      status: "verify",
      summary: "Raccorder les niveaux et préserver les passages d’air en même temps que le salon.",
      facts: [
        "SPC en continuité avec le salon si niveaux et fractionnements fabricant le permettent.",
        "Profils de transition et plinthes seulement après calepinage."
      ],
      cautions: [
        "Mesurer chaque seuil et le jeu sous chaque porte avant commande."
      ]
    },
    {
      id: "technique",
      code: "SS-CHA",
      name: "Local technique / chaudière",
      shortName: "Local chaudière",
      status: "probable",
      summary: "Le conduit concentrique observé rend une chaudière étanche/type C probable, mais la plaque signalétique reste la preuve.",
      facts: [
        "Aspiration du local seulement après confirmation du type C et du plan de ventilation.",
        "Conserver accès aux vannes, dégagements, ventilations et entretien.",
        "Prévoir un détecteur CO conforme EN 50291 selon sa notice."
      ],
      cautions: [
        "Suspendre l’aspiration si la plaque contredit le type C ou si un doute subsiste.",
        "Aucune gaine VMC ne doit toucher le conduit de fumées ni les tuyaux cuivre."
      ]
    },
    {
      id: "garage",
      code: "SS-GAR",
      name: "Garage",
      shortName: "Garage",
      status: "confirmed",
      summary: "Zone à maintenir aérauliquement séparée des pièces aménagées.",
      facts: [
        "Ventilation directe vers l’extérieur maintenue.",
        "Séparation et porte vers les zones habitées conservées étanches."
      ],
      cautions: [
        "Ne jamais rejeter la VMC dans le garage.",
        "Ne pas créer de grille de transfert vers la chambre, le dressing ou le salon."
      ]
    },
    {
      id: "vmc",
      code: "LOT-VMC",
      name: "VMC et électricité",
      shortName: "VMC",
      status: "verify",
      summary: "Aldes EasyHOME HYGRO COMPACT ; variante exacte à lire sur l’étiquette avant achat des bouches et accessoires.",
      facts: [
        "Classic : 4 piquages Ø80, 1 piquage Ø125, rejet Ø160 et antivibratiles intégrés.",
        "Rejet Ø160 sur environ 3 m avec une courbe, sans U ; réduction 160→125 seulement sur les 5–10 derniers cm si nécessaire.",
        "Support plat MDF/mélaminé 18–19 mm sur hourdis identifié, jamais dans une poutrelle.",
        "Ligne dédiée 3G1,5 mm² sur environ 20 m ; IRL Ø16 sur les parties droites."
      ],
      cautions: [
        "Décision actuelle : conserver le C10 existant, malgré l’indication constructeur de protection 2 A.",
        "La notice consultée ne confirme pas une coupure thermique automatique du moteur."
      ]
    },
    {
      id: "exterieur",
      code: "LOT-EXT",
      name: "Extérieur",
      shortName: "Extérieur",
      status: "verify",
      summary: "Un seul mur du sous-sol est imperméabilisé par l’extérieur ; dressing, chambre et local technique ne sont pas concernés.",
      facts: [
        "Reporter précisément le mur traité sur le plan avant les finitions.",
        "Photographier les couches, regards et raccords avant remblaiement."
      ],
      cautions: [
        "Confirmer l’exutoire, la pente du drain et toute réparation de canalisation avant fermeture de la tranchée."
      ]
    }
  ],

  phases: [
    { id: "surveys", number: 1, name: "Relevés", summary: "Étiquettes, planéité, surfaces, seuils, baie, plafond et radiateur." },
    { id: "strip", number: 2, name: "Déposes", summary: "Ancien cadre, radiateur, peinture friable et salpêtre à sec." },
    { id: "networks", number: 3, name: "Réseaux", summary: "VMC, percements, rejet, électricité et préparation hydraulique." },
    { id: "window", number: 4, name: "Menuiserie", summary: "Fenêtre en applique, étanchéité et raccord futur du placo." },
    { id: "walls", number: 5, name: "Murs et air", summary: "Solin minéral, ossatures, lame ventilée, grilles et essais fumée." },
    { id: "finishes", number: 6, name: "Sol et plafond", summary: "DPM, SPC et plafond T24 après tous les réseaux." },
    { id: "fitout", number: 7, name: "Aménagement", summary: "Radiateur, dressing sur plots, plinthes, grilles et capteurs." },
    { id: "commission", number: 8, name: "Réception", summary: "Débits, bruit, chauffage, photos et relevé hygrométrique initial." }
  ],

  tasks: [
    { id: "label-vmc", room: "vmc", phase: "surveys", priority: "blocker", title: "Photographier l’étiquette du caisson Aldes", detail: "Noter la référence et la variante exacte : Classic, Premium MW ou autre." },
    { id: "label-boiler", room: "technique", phase: "surveys", priority: "blocker", title: "Confirmer le type C sur la plaque chaudière", detail: "L’observation du conduit concentrique est seulement un indice probable." },
    { id: "measure-slabs", room: "salon", phase: "surveys", priority: "blocker", title: "Mesurer la planéité avec une règle de 2 m", detail: "Relever point haut, plus grand creux, seuils et jeu sous les portes dans chaque pièce." },
    { id: "measure-window", room: "dressing", phase: "surveys", priority: "blocker", title: "Relever baie brute et diagonales", detail: "Valider le jeu autour des dimensions hors tout 650 × 480 mm." },
    { id: "smoke-route", room: "dressing", phase: "walls", priority: "blocker", title: "Tester le chemin d’air à la fumée", detail: "Pièce → sous le meuble → grilles basses → lame 4–5 cm → extraction haute Ø80." },
    { id: "map-exterior-wall", room: "exterieur", phase: "surveys", priority: "high", title: "Reporter le seul mur traité par l’extérieur", detail: "Ne pas appliquer cette protection au dressing, à la chambre ou au local technique." },
    { id: "measure-ceiling", room: "dressing", phase: "surveys", priority: "high", title: "Calepiner le plafond 600 × 600", detail: "Mesurer la retombée sous réseaux, les accès VMC et la position des dalles LED." },
    { id: "measure-radiator", room: "dressing", phase: "surveys", priority: "high", title: "Dimensionner le futur radiateur", detail: "Mur droit disponible, puissance actuelle, poids, entraxe et trajet des tuyaux." },
    { id: "survey-thresholds", room: "circulation", phase: "surveys", priority: "high", title: "Mesurer seuils et passages sous portes", detail: "Vérifier niveaux SPC, profils et balayage d’air." },
    { id: "survey-vmc-route", room: "vmc", phase: "surveys", priority: "high", title: "Tracer toutes les gaines", detail: "Longueurs Ø80, coudes, rejet Ø160 et dernière réduction éventuelle." },
    { id: "locate-drain", room: "exterieur", phase: "surveys", priority: "high", title: "Valider drain, pente et exutoire", detail: "Inclure regards de contrôle et état de la canalisation concernée." },
    { id: "remove-radiator", room: "dressing", phase: "strip", priority: "normal", title: "Déposer le radiateur avant doublage", detail: "Permettre la continuité du placo et de la lame derrière son ancien emplacement." },
    { id: "remove-window", room: "dressing", phase: "strip", priority: "normal", title: "Déposer l’ancien cadre métallique", detail: "Réparer et mettre d’aplomb la maçonnerie avant la nouvelle pose." },
    { id: "brush-salts", room: "dressing", phase: "strip", priority: "high", title: "Brosser le salpêtre à sec", detail: "FFP2, brosse dure et aspiration ; ne pas laver les sels à l’eau." },
    { id: "repair-joints", room: "dressing", phase: "strip", priority: "normal", title: "Reprendre les joints délités", detail: "Puis mesurer la zone avant commande d’un mortier d’assainissement classe R." },
    { id: "support-vmc", room: "vmc", phase: "networks", priority: "high", title: "Créer le support plat du caisson", detail: "MDF/mélaminé 18–19 mm ; perçage test dans un hourdis identifié, jamais une poutrelle." },
    { id: "install-vmc-branches", room: "vmc", phase: "networks", priority: "high", title: "Poser les branches d’aspiration Ø80", detail: "Dressing, chambre et local technique selon les piquages réellement disponibles." },
    { id: "install-exhaust", room: "vmc", phase: "networks", priority: "high", title: "Poser le rejet Ø160", detail: "Environ 3 m, une courbe, aucun U ; pente légère vers l’extérieur." },
    { id: "wire-vmc", room: "vmc", phase: "networks", priority: "high", title: "Créer la ligne VMC dédiée", detail: "3G1,5 mm², environ 20 m, IRL Ø16, Wago 221 et étiquette. C10 conservé par décision." },
    { id: "prepare-radiator-pipes", room: "dressing", phase: "networks", priority: "normal", title: "Préparer le déplacement hydraulique", detail: "Éviter tout contact avec gaines VMC et conduit chaudière." },
    { id: "repair-exterior-pipe", room: "exterieur", phase: "networks", priority: "high", title: "Tester toute canalisation réparée", detail: "Valider l’écoulement et photographier avant remblaiement." },
    { id: "install-window", room: "dressing", phase: "window", priority: "high", title: "Poser la GoodHome en applique", detail: "Fixations dans la maçonnerie, cales rigides basses et joint expansif ; la mousse ne porte pas." },
    { id: "finish-window", room: "dressing", phase: "window", priority: "normal", title: "Raccorder le placo au dormant", detail: "Placo à fleur, petite cornière PVC collée et joint souple fin contre la fenêtre." },
    { id: "window-drains", room: "dressing", phase: "window", priority: "high", title: "Préserver les évacuations de la fenêtre", detail: "Ne pas visser l’habillage dans le dormant ni bloquer les trous d’eau." },
    { id: "mineral-cove", room: "dressing", phase: "walls", priority: "normal", title: "Former la gorge minérale dalle/mur", detail: "Solin arrondi compatible, idéalement à base de chaux hydraulique." },
    { id: "frame-dressing", room: "dressing", phase: "walls", priority: "high", title: "Monter l’ossature indépendante", detail: "R48/M48 sur EPDM, lame continue de 4–5 cm, BA13 hydro arrêté environ 10 mm au-dessus du sol fini." },
    { id: "air-inlets-dressing", room: "dressing", phase: "walls", priority: "high", title: "Créer les entrées basses et l’extraction haute", detail: "Conserver la continuité dans l’angle de la lame et un accès d’inspection." },
    { id: "frame-bedroom", room: "chambre", phase: "walls", priority: "high", title: "Reproduire le montage du dressing", detail: "Ossature indépendante, BA13 hydro, lame 4–5 cm, grilles basses et aspiration haute." },
    { id: "bedroom-fresh-air", room: "chambre", phase: "walls", priority: "high", title: "Préserver le balayage d’air de la chambre", detail: "Entrée d’air neuf et passage sous porte indépendamment de l’aspiration de la lame." },
    { id: "boiler-clearances", room: "technique", phase: "walls", priority: "high", title: "Conserver ventilations et accès chaudière", detail: "Aucun placo, meuble ou stockage devant les organes d’entretien." },
    { id: "garage-separation", room: "garage", phase: "walls", priority: "high", title: "Maintenir la séparation avec le garage", detail: "Aucune grille de transfert et aucune évacuation VMC dans le garage." },
    { id: "prep-slab", room: "salon", phase: "finishes", priority: "high", title: "Préparer localement la dalle", detail: "Poncer seulement les bosses et reboucher les défauts ponctuels avec un produit compatible." },
    { id: "lay-dpm", room: "salon", phase: "finishes", priority: "high", title: "Poser le DPM continu", detail: "Recouvrements, adhésifs compatibles et remontées périphériques sans perforation inutile." },
    { id: "lay-spc", room: "salon", phase: "finishes", priority: "normal", title: "Poser le SPC", detail: "Sous-couche intégrée, jeux et fractionnements selon la notice du produit retenu." },
    { id: "lay-dressing-floor", room: "dressing", phase: "finishes", priority: "normal", title: "Poser DPM + SPC dans le dressing", detail: "Enduit minéral démarré au-dessus de la remontée du film, rives inspectables." },
    { id: "lay-bedroom-floor", room: "chambre", phase: "finishes", priority: "normal", title: "Poser DPM + SPC dans la chambre", detail: "Même référence que le dressing après validation de la planéité." },
    { id: "install-t24", room: "dressing", phase: "finishes", priority: "normal", title: "Installer le plafond T24 démontable", detail: "Dalles roche/LED 600 × 600 et accès aux raccords VMC et tuyaux." },
    { id: "install-radiator", room: "dressing", phase: "fitout", priority: "normal", title: "Poser le radiateur vertical", detail: "Fixations reprises dans la structure/maçonnerie, purge accessible et essai de pression." },
    { id: "install-wardrobe", room: "dressing", phase: "fitout", priority: "high", title: "Poser le dressing sur pieds ou plots", detail: "Plinthe ajourée/démontable et véritable passage d’air sous les caissons." },
    { id: "install-sensors", room: "dressing", phase: "fitout", priority: "normal", title: "Installer les hygromètres", detail: "Un appareil min/max dans le volume fermé et un relevé de référence dans la pièce." },
    { id: "test-airflows", room: "vmc", phase: "commission", priority: "blocker", title: "Contrôler chaque aspiration et le rejet", detail: "Sens d’air, débit ressenti, bruit, vibrations et rejet effectif à l’extérieur." },
    { id: "pressure-test", room: "dressing", phase: "commission", priority: "high", title: "Purger et tester le radiateur déplacé", detail: "Contrôler raccords et pression avant fermeture définitive." },
    { id: "baseline-rh", room: "dressing", phase: "commission", priority: "high", title: "Créer la semaine hygrométrique de référence", detail: "Température et RH dans la pièce et dans le dressing fermé." },
    { id: "winter-inspections", room: "dressing", phase: "commission", priority: "normal", title: "Programmer les inspections du premier hiver", detail: "Chaque mois derrière les meubles, aux pieds des murs et aux rives du DPM." },
    { id: "photo-reference", room: "salon", phase: "commission", priority: "normal", title: "Conserver les photos avant fermeture", detail: "Rives DPM, pied des murs, trappes, réseaux et chemin d’air." }
  ],

  purchases: [
    { id: "ffp2", item: "FFP2 + brosse dure + consommables d’aspiration", rooms: ["dressing"], category: "Protection", timing: "now", condition: "Brossage à sec du salpêtre", quantity: "Selon durée du nettoyage" },
    { id: "hygrometer", item: "Hygromètre min/max", rooms: ["dressing"], category: "Suivi", timing: "now", condition: "Dans le dressing fermé", quantity: "1 minimum" },
    { id: "co-detector", item: "Détecteur CO EN 50291", rooms: ["technique"], category: "Sécurité", timing: "now", condition: "Pose selon la notice", quantity: "1" },
    { id: "dpm", item: "DPM/PE 300–500 µm + adhésif compatible", rooms: ["salon", "dressing", "chambre", "circulation"], category: "Sol", timing: "measure", condition: "Après relevé des m², recouvrements et remontées", quantity: "Surface + chutes" },
    { id: "spc", item: "SPC rigide à sous-couche intégrée", rooms: ["salon", "dressing", "chambre", "circulation"], category: "Sol", timing: "measure", condition: "Après contrôle de planéité et calepinage", quantity: "m² + marge fabricant" },
    { id: "patching", item: "Produit de rebouchage ponctuel compatible", rooms: ["salon", "dressing", "chambre"], category: "Sol", timing: "reference", condition: "Après diagnostic des défauts", quantity: "Selon creux" },
    { id: "sanimur", item: "Mortier d’assainissement classe R + mortier de joints", rooms: ["dressing"], category: "Mur", timing: "measure", condition: "Zone salpêtrée + 1 m ; épaisseur minimale 20 mm", quantity: "Après m²" },
    { id: "frame", item: "R48/M48 + EPDM + BA13 hydro", rooms: ["dressing", "chambre"], category: "Mur", timing: "plan", condition: "Après plan des contre-cloisons", quantity: "Longueurs et hauteurs" },
    { id: "air-grilles", item: "Grilles basses + manches/bouches Ø80", rooms: ["dressing", "chambre"], category: "Ventilation", timing: "reference", condition: "Après plan VMC et test du chemin d’air", quantity: "Selon branches" },
    { id: "wardrobe-feet", item: "Pieds/plots ou socle ajouré", rooms: ["dressing"], category: "Aménagement", timing: "plan", condition: "Après conception des meubles", quantity: "Selon caissons" },
    { id: "window", item: "Fenêtre GoodHome 65 × 48 cm", rooms: ["dressing"], category: "Menuiserie", timing: "measure", condition: "Après baie brute et diagonales", quantity: "1", price: "82,90 € affichés le 12/07/2026" },
    { id: "window-fixings", item: "Fixations maçonnerie, cales, joint expansif et mousse faible expansion", rooms: ["dressing"], category: "Menuiserie", timing: "reference", condition: "Après choix de la pose et du support", quantity: "1 kit adapté" },
    { id: "window-trim", item: "Petite cornière PVC blanche + colle + joint souple", rooms: ["dressing"], category: "Finition", timing: "measure", condition: "Après pose de la fenêtre et mesure du raccord", quantity: "Périmètre utile" },
    { id: "radiator", item: "Radiateur à eau vertical étroit + raccords", rooms: ["dressing"], category: "Chauffage", timing: "measure", condition: "Après puissance, poids, mur et tuyaux", quantity: "1" },
    { id: "vmc-branches", item: "Gaines, bouches, manchettes et colliers Ø80", rooms: ["vmc", "dressing", "chambre", "technique"], category: "Ventilation", timing: "reference", condition: "Après lecture de la variante et inventaire du kit", quantity: "Selon plan" },
    { id: "vmc-exhaust", item: "Conduit Ø160 + réduction conique terminale 160→125", rooms: ["vmc"], category: "Ventilation", timing: "plan", condition: "Après tracé définitif", quantity: "Environ 3 m + 1 courbe" },
    { id: "vmc-support", item: "MDF/mélaminé 18–19 mm", rooms: ["vmc"], category: "Ventilation", timing: "measure", condition: "Après mesure de la zone d’appui", quantity: "1 plaque" },
    { id: "vmc-fixings", item: "DuoPower 8×40/50 + vis adaptées", rooms: ["vmc"], category: "Fixation", timing: "reference", condition: "Après perçage test et calcul de l’ancrage utile", quantity: "Selon support" },
    { id: "vmc-electric", item: "R2V 3G1,5 + IRL Ø16 + Wago 221 + boîte + étiquette", rooms: ["vmc"], category: "Électricité", timing: "measure", condition: "Après inventaire de la longueur disponible", quantity: "Environ 20 m" },
    { id: "t24", item: "Kit T24 + dalles laine de roche/LED 600 × 600", rooms: ["dressing"], category: "Plafond", timing: "plan", condition: "Après calepinage et mesure de la retombée", quantity: "Selon trame" },
    { id: "aldes-kit", item: "Caisson/kit Aldes EasyHOME HYGRO COMPACT", rooms: ["vmc"], category: "Déjà présent", timing: "owned", condition: "Variante et contenu exacts à confirmer", quantity: "1", defaultOwned: true },
    { id: "delta-roll", item: "Rouleau DELTA-MS", rooms: ["dressing"], category: "Déjà présent", timing: "owned", condition: "Montage intérieur abandonné ; conserver non percé en recours", quantity: "1 (~65 €)", defaultOwned: true },
    { id: "breaker-c10", item: "Disjoncteur C10 existant", rooms: ["vmc"], category: "Déjà présent", timing: "owned", condition: "Conservé par décision explicite ; noter PH/UNI", quantity: "1", defaultOwned: true },
    { id: "trotec", item: "Capteur Trotec", rooms: ["dressing"], category: "Déjà présent", timing: "owned", condition: "Pour essais ; ne remplace pas l’hygromètre permanent", quantity: "1", defaultOwned: true }
  ],

  doNotBuy: [
    "Anti-salpêtre filmogène, peinture acrylique dite microporeuse, époxy ou cuvelage intérieur.",
    "DELTA-PT, DELTA-MS intérieur, PermaSEAL et accessoires tant que le plan B n’est pas déclenché.",
    "XPS 30 mm de l’ancien scénario, chape lourde ou ragréage généralisé non validé.",
    "Silentblocs séparés pour le caisson sans essai démontrant leur nécessité.",
    "Disjoncteur C2 tant que la décision de conserver le C10 n’est pas réouverte.",
    "Radiateur, SPC, fenêtre ou plafond avant leurs mesures bloquantes."
  ],

  decisions: [
    { date: "11/07/2026", scope: "Sol principal", status: "confirmed", title: "SPC retenu comme solution mince et réversible", impact: "Bloquer XPS, chape et achat SPC avant planéité." },
    { date: "11/07/2026", scope: "Dressing + chambre", status: "confirmed", title: "Même montage : DPM + SPC + lame ventilée 4–5 cm", impact: "Supprimer XPS et accessoires DELTA du plan actif." },
    { date: "11/07/2026", scope: "Chemin d’air", status: "confirmed", title: "Sous les meubles sur plots → grilles basses → lame → extraction Ø80", impact: "Acheter grilles et socles seulement après test." },
    { date: "11/07/2026", scope: "Fenêtre", status: "confirmed", title: "GoodHome 65 × 48 cm en applique, placo à fleur du dormant", impact: "Remplace l’ancienne piste PRIA ; fixations séparées." },
    { date: "11/07/2026", scope: "Radiateur", status: "confirmed", title: "Déplacement sur le mur droit ; vertical étroit préféré", impact: "Dimensionnement et renforts avant achat." },
    { date: "11/07/2026", scope: "Plafond dressing", status: "confirmed", title: "T24 démontable 600 × 600, dalles roche et LED", impact: "Calepiner avant commande ; accès VMC préservé." },
    { date: "11/07/2026", scope: "VMC", status: "verify", title: "Rejet Ø160 puis réduction Ø125 terminale admise", impact: "Tracer ~3 m sans U et lire la variante exacte du caisson." },
    { date: "11/07/2026", scope: "Électricité VMC", status: "warning", title: "C10 existant conservé", impact: "Pas de C2 à acheter ; écart à l’indication Aldes de 2 A documenté." },
    { date: "11/07/2026", scope: "Extérieur", status: "confirmed", title: "Un seul mur est imperméabilisé par l’extérieur", impact: "Cette protection ne couvre ni dressing, ni chambre, ni local technique." },
    { date: "12/07/2026", scope: "Suivi", status: "confirmed", title: "Premier hiver sous surveillance", impact: "RH cible <60 %, investigation si >65 % durable, odeur, moisissure ou eau liquide." }
  ],

  alerts: [
    { label: "RH durablement >65 %", detail: "dans le dressing fermé malgré l’extraction" },
    { label: "Odeur de moisi", detail: "dans la lame, le meuble ou la pièce" },
    { label: "Moisissure visible", detail: "sur textile, placo, meuble ou pied de mur" },
    { label: "Eau liquide", detail: "au pied du mur, en rive du DPM ou sous le sol" }
  ],

  sources: [
    {
      label: "Aldes — EasyHOME HYGRO COMPACT Classic",
      url: "https://www.aldes.fr/produits/ventilation-individuelle-simple-flux/ventilation-simple-flux/vmc-simple-flux-hygroreglable/easyhome-hygro-compact-classic"
    },
    {
      label: "Aldes — notice d’installation et de maintenance",
      url: "https://assets.aldes.fr/assets/docsFR/easyhome-hygro-compact-classic-notice-d-installation-et-de-maintenance.pdf"
    },
    {
      label: "Castorama — fenêtre GoodHome 65 × 48 cm",
      url: "https://www.castorama.fr/fenetre-abattante-par-le-haut-double-vitrage-goodhome-en-pvc-blanc-l-65-x-h-48-cm/5036581078942_CAFR.prd"
    }
  ]
};
