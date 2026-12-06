/* ==========================================================================
   APRÈS MINUIT — Données de démonstration
   --------------------------------------------------------------------------
   TOUTES les données provisoires du site sont centralisées ici :
   coordonnées, réseaux sociaux, navigation, catégories, produits,
   articles de conseils et questions de la FAQ.

   Pour remplacer un contenu : modifier la valeur correspondante ci-dessous.
   Les placeholders sont entre crochets (ex. « [À communiquer] ») pour être
   faciles à retrouver avec une simple recherche sur « [ ».

   Une valeur `null` signifie « contenu pas encore fourni » : le site affiche
   alors un texte provisoire explicite (« Description courte à fournir. »,
   « Photo produit à venir », etc.).

   Ce fichier est un script classique (pas un module ES) afin que le site
   fonctionne aussi en ouvrant directement index.html (protocole file://).
   ========================================================================== */

window.AM_DATA = {
  /* ----- Informations générales ----- */
  site: {
    nom: 'APRÈS MINUIT',
    slogan: 'Bien-être naturel · Côte d\'Ivoire',
    phraseMarque: 'Infusions, huiles, miels et boissons inspirés par la nature ivoirienne, pour prendre soin de soi en toute sérénité.',
    // URL publique du site (à remplacer au moment de la mise en ligne)
    url: 'https://www.domaine-a-definir.ci',
    // Logo affiché dans la pastille ronde de l'en-tête et du pied de page
    logo: 'assets/img/logo/apres-minuit-logo.webp'
  },

  /* ----- Coordonnées (page Contact, pied de page) ----- */
  coordonnees: {
    telephone: '[À communiquer]',
    email: '[À communiquer]',
    adresse: '[À communiquer]',
    horaires: '[À communiquer]',
    // Numéro WhatsApp au format international, chiffres uniquement
    // (ex. '2250700000000'). Tant qu'il vaut null, les boutons WhatsApp
    // renvoient vers la page Contact.
    whatsapp: null,
    whatsappLibelle: '[Numéro WhatsApp à communiquer]'
  },

  /* ----- Réseaux sociaux (url: null = lien pas encore fourni) ----- */
  reseaux: [
    { id: 'instagram', nom: 'Instagram', url: null },
    { id: 'facebook', nom: 'Facebook', url: null },
    { id: 'tiktok', nom: 'TikTok', url: null }
  ],

  /* ----- Navigation principale (identique sur toutes les pages) ----- */
  navigation: [
    { id: 'accueil', libelle: 'Accueil', url: 'index.html' },
    { id: 'univers', libelle: 'Notre univers', url: 'univers.html' },
    { id: 'produits', libelle: 'Nos produits', url: 'produits.html' },
    { id: 'conseils', libelle: 'Conseils', url: 'conseils.html' },
    { id: 'faq', libelle: 'FAQ', url: 'faq.html' },
    { id: 'contact', libelle: 'Contact', url: 'contact.html' }
  ],

  /* ----- Liens « Informations » du pied de page ----- */
  informations: [
    { libelle: 'Questions fréquentes', url: 'faq.html' },
    { libelle: 'Mentions légales', url: 'mentions-legales.html' },
    { libelle: 'Politique de confidentialité', url: 'confidentialite.html' }
  ],

  /* ----- Catégories de produits (identifiants utilisés dans ?cat=) ----- */
  categories: [
    { id: 'infusions', nom: 'Infusions', singulier: 'Infusion' },
    { id: 'huiles', nom: 'Huiles', singulier: 'Huile' },
    { id: 'miels', nom: 'Miels', singulier: 'Miel' },
    { id: 'boissons', nom: 'Boissons', singulier: 'Boisson' }
  ],

  /*
    Précautions affichées sur une fiche produit tant que le champ
    `precautions` du produit n'est pas renseigné.
    TEXTE PROVISOIRE : à faire valider par la marque.
  */
  precautionsGenerales: 'Texte provisoire à valider : en cas de grossesse, d\'allaitement, de traitement médical ou d\'allergie connue, demandez l\'avis d\'un professionnel de santé avant utilisation. Conserver hors de portée des enfants.',

  /*
    ----- Produits -----
    Modèle d'un produit :
    {
      id: 'identifiant-unique',          // utilisé dans produit.html?id=…
      categorie: 'infusions',            // id d'une catégorie ci-dessus
      nom: '[Nom du produit]',
      descriptionCourte: null,           // 1 à 2 phrases (cartes)
      descriptionLongue: null,           // texte de la fiche produit
      composition: null,
      origine: null,
      conseils: null,                    // conseils d'utilisation
      precautions: null,                 // sinon precautionsGenerales
      images: [],                        // [{ src, srcset (facultatif), alt, largeur, hauteur }]
      misEnAvant: false                  // true = affiché sur l'accueil
    }
    Aucun prix : le site sert uniquement à la découverte.
  */
  produits: [
    { id: 'infusion-01', categorie: 'infusions', nom: 'Infusion Rose', descriptionCourte: null, descriptionLongue: null, composition: null, origine: null, conseils: null, precautions: null, images: [{ src: 'assets/img/illustrations/ill-03-infusion-rose-640.webp', srcset: 'assets/img/illustrations/ill-03-infusion-rose-320.webp 320w, assets/img/illustrations/ill-03-infusion-rose-640.webp 640w', alt: 'Coffret d\'infusion APRÈS MINUIT « Rose », sachets de fleurs séchées et pétales roses sur un tapis clair.', largeur: 632, hauteur: 832 }], misEnAvant: true },
    { id: 'infusion-02', categorie: 'infusions', nom: '[Nom de l\'infusion 02]', descriptionCourte: null, descriptionLongue: null, composition: null, origine: null, conseils: null, precautions: null, images: [], misEnAvant: false },
    { id: 'infusion-03', categorie: 'infusions', nom: '[Nom de l\'infusion 03]', descriptionCourte: null, descriptionLongue: null, composition: null, origine: null, conseils: null, precautions: null, images: [], misEnAvant: false },
    { id: 'huile-01', categorie: 'huiles', nom: '[Nom de l\'huile 01]', descriptionCourte: null, descriptionLongue: null, composition: null, origine: null, conseils: null, precautions: null, images: [], misEnAvant: true },
    { id: 'huile-02', categorie: 'huiles', nom: '[Nom de l\'huile 02]', descriptionCourte: null, descriptionLongue: null, composition: null, origine: null, conseils: null, precautions: null, images: [], misEnAvant: false },
    { id: 'huile-03', categorie: 'huiles', nom: '[Nom de l\'huile 03]', descriptionCourte: null, descriptionLongue: null, composition: null, origine: null, conseils: null, precautions: null, images: [], misEnAvant: false },
    { id: 'miel-01', categorie: 'miels', nom: '[Nom du miel 01]', descriptionCourte: null, descriptionLongue: null, composition: null, origine: null, conseils: null, precautions: null, images: [], misEnAvant: true },
    { id: 'miel-02', categorie: 'miels', nom: '[Nom du miel 02]', descriptionCourte: null, descriptionLongue: null, composition: null, origine: null, conseils: null, precautions: null, images: [], misEnAvant: false },
    { id: 'miel-03', categorie: 'miels', nom: '[Nom du miel 03]', descriptionCourte: null, descriptionLongue: null, composition: null, origine: null, conseils: null, precautions: null, images: [], misEnAvant: false },
    { id: 'boisson-01', categorie: 'boissons', nom: 'Flacon aux racines', descriptionCourte: null, descriptionLongue: null, composition: null, origine: null, conseils: null, precautions: null, images: [{ src: 'assets/img/illustrations/ill-05-flacon-aux-racines-640.webp', srcset: 'assets/img/illustrations/ill-05-flacon-aux-racines-320.webp 320w, assets/img/illustrations/ill-05-flacon-aux-racines-640.webp 640w', alt: 'Flacon garni de racines et de raisins, vu de dessus sur une planche en bois entourée de raisins et de feuillage.', largeur: 644, hauteur: 840 }], misEnAvant: false },
    { id: 'boisson-02', categorie: 'boissons', nom: '[Nom de la boisson 02]', descriptionCourte: null, descriptionLongue: null, composition: null, origine: null, conseils: null, precautions: null, images: [], misEnAvant: false },
    { id: 'boisson-03', categorie: 'boissons', nom: '[Nom de la boisson 03]', descriptionCourte: null, descriptionLongue: null, composition: null, origine: null, conseils: null, precautions: null, images: [], misEnAvant: false }
  ],

  /* ----- Thèmes des conseils (identifiants utilisés dans ?theme=) ----- */
  themesConseils: [
    { id: 'plantes', nom: 'Plantes' },
    { id: 'infusions', nom: 'Infusions' },
    { id: 'habitudes', nom: 'Habitudes' },
    { id: 'ingredients', nom: 'Ingrédients' }
  ],

  /*
    ----- Articles de conseils -----
    Modèle :
    {
      id: 'identifiant-unique',      // utilisé dans article.html?id=…
      theme: 'infusions',            // id d'un thème ci-dessus
      titre: '…',
      chapo: '…',                    // résumé affiché dans la liste
      date: 'AAAA-MM-JJ',
      image: null,                   // { src, alt, largeur, hauteur }
      demo: true,                    // true = bandeau « contenu à valider »
      corps: [                       // blocs : h2, h3, p, liste, liste-num, citation
        { type: 'p', texte: '…' },
        { type: 'liste', items: ['…', '…'] }
      ],
      precautions: '…' | null,       // encadré en fin d'article
      lies: ['id-article', …]        // articles liés (sinon : même thème)
    }
    Les textes ci-dessous sont des CONTENUS DE DÉMONSTRATION, à relire,
    compléter et valider par la marque avant mise en ligne.
  */
  articles: [
    {
      id: 'reussir-son-infusion',
      theme: 'infusions',
      titre: 'Réussir son infusion : dosage, température et temps',
      chapo: 'Trois paramètres simples suffisent pour révéler tous les arômes d\'une plante. Nos repères pour une tasse réussie.',
      date: '2026-11-18',
      image: null,
      demo: true,
      corps: [
        { type: 'p', texte: 'Préparer une infusion semble simple, et pourtant quelques gestes font toute la différence entre une tasse fade et une tasse généreuse. Voici les repères essentiels.' },
        { type: 'h2', texte: 'Le bon dosage' },
        { type: 'p', texte: 'Comptez en général une cuillère à café de plantes sèches pour une tasse d\'environ 25 cl. Ajustez ensuite selon vos goûts et les indications figurant sur l\'emballage.' },
        { type: 'h2', texte: 'La bonne température' },
        { type: 'p', texte: 'Une eau frémissante convient à la plupart des plantes. Les fleurs et feuilles délicates préfèrent une eau légèrement plus douce, autour de 80 à 90 °C.' },
        { type: 'h3', texte: 'Astuce' },
        { type: 'p', texte: 'Couvrez votre tasse pendant l\'infusion : les arômes restent dans la boisson au lieu de s\'échapper avec la vapeur.' },
        { type: 'h2', texte: 'Le temps d\'infusion' },
        { type: 'liste-num', items: ['Versez l\'eau chaude sur les plantes.', 'Laissez infuser 5 à 10 minutes selon l\'intensité souhaitée.', 'Filtrez, puis savourez sans attendre.'] },
        { type: 'citation', texte: 'Une infusion se prépare comme elle se boit : sans se presser.' }
      ],
      precautions: 'Les indications de cet article sont générales. Reportez-vous toujours aux conseils d\'utilisation de chaque produit.',
      lies: ['infusions-froides', 'plantes-de-cote-divoire']
    },
    {
      id: 'plantes-de-cote-divoire',
      theme: 'plantes',
      titre: 'À la découverte des plantes de Côte d\'Ivoire',
      chapo: 'Feuilles, fleurs, écorces : la flore ivoirienne offre une diversité remarquable, au cœur de nombreuses traditions.',
      date: '2026-11-04',
      image: null,
      demo: true,
      corps: [
        { type: 'p', texte: 'Des forêts du Sud aux savanes du Nord, la Côte d\'Ivoire abrite une flore d\'une grande richesse. Beaucoup de plantes accompagnent depuis longtemps la cuisine et les gestes du quotidien.' },
        { type: 'h2', texte: 'Une tradition vivante' },
        { type: 'p', texte: '[Paragraphe à rédiger par la marque : plantes utilisées dans la gamme, régions d\'origine, usages traditionnels.]' },
        { type: 'h2', texte: 'Bien choisir ses plantes' },
        { type: 'liste', items: ['Privilégier une origine clairement indiquée.', 'Observer la couleur et le parfum : des plantes bien séchées gardent leur caractère.', 'Conserver à l\'abri de la lumière, de la chaleur et de l\'humidité.'] },
        { type: 'citation', texte: 'Connaître une plante, c\'est d\'abord connaître la terre qui l\'a vue pousser.' }
      ],
      precautions: 'Certaines plantes peuvent être déconseillées dans des situations particulières (grossesse, allaitement, traitement médical). En cas de doute, demandez l\'avis d\'un professionnel de santé.',
      lies: ['reussir-son-infusion', 'bien-choisir-son-miel']
    },
    {
      id: 'rituel-du-soir',
      theme: 'habitudes',
      titre: 'Créer son rituel du soir pour ralentir',
      chapo: 'Quelques minutes suffisent pour marquer la fin de la journée et s\'offrir un moment rien qu\'à soi.',
      date: '2026-10-21',
      image: null,
      demo: true,
      corps: [
        { type: 'p', texte: 'Un rituel du soir n\'a rien de compliqué : c\'est une succession de petits gestes répétés chaque jour, qui signalent qu\'il est temps de ralentir.' },
        { type: 'h2', texte: 'Quelques idées de gestes' },
        { type: 'liste', items: ['Tamiser les lumières et éloigner les écrans.', 'Préparer une infusion et la savourer lentement.', 'Prendre quelques minutes pour respirer calmement.', 'Masser ses mains ou ses pieds avec une huile végétale.'] },
        { type: 'h2', texte: 'La régularité avant tout' },
        { type: 'p', texte: 'Peu importe la durée : c\'est la répétition qui transforme un geste en rituel. Choisissez deux ou trois habitudes qui vous plaisent et tenez-vous-y.' },
        { type: 'citation', texte: 'Après minuit, le monde ralentit. Et si l\'on commençait un peu plus tôt ?' }
      ],
      precautions: null,
      lies: ['reussir-son-infusion', 'huiles-vegetales']
    },
    {
      id: 'bien-choisir-son-miel',
      theme: 'ingredients',
      titre: 'Le miel : bien le choisir et le conserver',
      chapo: 'Liquide ou cristallisé, clair ou ambré : tout savoir pour apprécier pleinement le miel.',
      date: '2026-10-07',
      image: null,
      demo: true,
      corps: [
        { type: 'p', texte: 'Chaque miel est le reflet des fleurs butinées par les abeilles. Sa couleur, sa texture et son goût varient selon les saisons et les régions.' },
        { type: 'h2', texte: 'La cristallisation, un phénomène naturel' },
        { type: 'p', texte: 'Un miel qui se solidifie n\'est pas un miel abîmé : la cristallisation est naturelle. Pour le rendre de nouveau liquide, placez le pot quelques minutes au bain-marie tiède.' },
        { type: 'h2', texte: 'Bien le conserver' },
        { type: 'liste', items: ['À température ambiante, dans un endroit sec.', 'Pot bien fermé, pour éviter l\'humidité.', 'Avec une cuillère propre et sèche.'] }
      ],
      precautions: 'Le miel ne doit pas être donné aux enfants de moins d\'un an.',
      lies: ['huiles-vegetales', 'plantes-de-cote-divoire']
    },
    {
      id: 'huiles-vegetales',
      theme: 'ingredients',
      titre: 'Les huiles végétales : usages et conservation',
      chapo: 'Pour le corps, les cheveux ou le plaisir d\'un massage : les bons réflexes pour utiliser ses huiles.',
      date: '2026-09-23',
      image: null,
      demo: true,
      corps: [
        { type: 'p', texte: 'Les huiles végétales accompagnent de nombreux gestes de soin. Bien utilisées et bien conservées, elles gardent toutes leurs qualités.' },
        { type: 'h2', texte: 'Quelques usages' },
        { type: 'liste', items: ['En massage, sur une peau propre.', 'Sur les longueurs des cheveux, en soin avant shampoing.', '[Usages spécifiques à la gamme à préciser par la marque.]'] },
        { type: 'h2', texte: 'Conservation' },
        { type: 'p', texte: 'Conservez vos huiles à l\'abri de la lumière et de la chaleur, flacon bien fermé, et respectez la date indiquée sur l\'emballage.' }
      ],
      precautions: 'Avant une première utilisation, faites un essai sur une petite zone de peau. Évitez le contact avec les yeux.',
      lies: ['rituel-du-soir', 'bien-choisir-son-miel']
    },
    {
      id: 'infusions-froides',
      theme: 'infusions',
      titre: 'Infusions froides : une alternative rafraîchissante',
      chapo: 'Sous le soleil ivoirien, l\'infusion se déguste aussi glacée. Mode d\'emploi.',
      date: '2026-09-09',
      image: null,
      demo: true,
      corps: [
        { type: 'p', texte: 'L\'infusion à froid révèle des arômes plus doux et moins amers. Elle demande simplement un peu d\'anticipation.' },
        { type: 'h2', texte: 'La méthode' },
        { type: 'liste-num', items: ['Placez les plantes dans une carafe d\'eau fraîche.', 'Laissez infuser plusieurs heures au réfrigérateur.', 'Filtrez et servez frais.'] },
        { type: 'h3', texte: 'Variante express' },
        { type: 'p', texte: 'Préparez une infusion chaude plus concentrée, puis versez-la sur des glaçons.' }
      ],
      precautions: 'Une infusion froide se conserve au réfrigérateur et se consomme rapidement, dans les 24 heures.',
      lies: ['reussir-son-infusion', 'rituel-du-soir']
    }
  ],

  /*
    ----- FAQ -----
    Questions regroupées par thème. Une réponse peut proposer un lien :
    { q: 'Question ?', r: 'Réponse.', lien: { texte: 'Libellé', url: 'page.html' } }
  */
  faq: [
    {
      id: 'produits',
      theme: 'Produits',
      questions: [
        { q: 'Que contiennent vos produits ?', r: 'Nos produits sont élaborés à partir d\'ingrédients d\'origine naturelle. La composition de chacun est indiquée sur sa fiche produit et sur son emballage.', lien: { texte: 'Voir le catalogue', url: 'produits.html' } },
        { q: 'Comment utiliser vos produits ?', r: 'Chaque fiche produit comporte des conseils d\'utilisation. Notre rubrique Conseils propose aussi des repères pour préparer une infusion ou conserver un miel.', lien: { texte: 'Lire nos conseils', url: 'conseils.html' } },
        { q: 'Vos produits conviennent-ils à tout le monde ?', r: 'Certaines précautions peuvent s\'appliquer, notamment en cas de grossesse, d\'allaitement, de traitement médical ou d\'allergie. Consultez la rubrique « Précautions » de chaque fiche et, en cas de doute, demandez l\'avis d\'un professionnel de santé.' },
        { q: 'Où vos produits sont-ils préparés ?', r: '[À communiquer]' }
      ]
    },
    {
      id: 'commande',
      theme: 'Commande & informations',
      questions: [
        { q: 'Puis-je acheter vos produits sur le site ?', r: 'Non. Ce site est un catalogue de découverte : il ne propose ni prix, ni panier, ni paiement en ligne. Pour toute demande, contactez-nous via le formulaire ou WhatsApp.', lien: { texte: 'Nous contacter', url: 'contact.html' } },
        { q: 'Comment obtenir des informations sur un produit ?', r: 'Depuis une fiche produit, cliquez sur « Demander des informations » : le formulaire de contact s\'ouvre avec le produit déjà indiqué.' },
        { q: 'Où trouver vos produits ?', r: '[Points de vente à communiquer]' }
      ]
    },
    {
      id: 'livraison',
      theme: 'Livraison',
      questions: [
        { q: 'Proposez-vous la livraison ?', r: '[Modalités de livraison à communiquer]' },
        { q: 'Dans quelles zones livrez-vous ?', r: '[Zones de livraison à communiquer]' },
        { q: 'Quels sont les délais ?', r: '[Délais à communiquer]' }
      ]
    },
    {
      id: 'marque',
      theme: 'Marque',
      questions: [
        { q: 'Qui se cache derrière APRÈS MINUIT ?', r: 'APRÈS MINUIT est une marque ivoirienne de bien-être naturel. [Présentation de l\'équipe à fournir]', lien: { texte: 'Découvrir notre univers', url: 'univers.html' } },
        { q: 'Vos engagements sont-ils certifiés ?', r: 'Nos engagements (naturalité, authenticité, savoir-faire, bien-être) décrivent notre démarche ; ils ne constituent ni des certifications ni des garanties officielles.' },
        { q: 'Proposez-vous des partenariats ?', r: 'Oui, nous étudions volontiers les propositions de partenariat et de distribution. Choisissez le sujet « Partenariat » dans le formulaire de contact.', lien: { texte: 'Proposer un partenariat', url: 'contact.html' } }
      ]
    }
  ]
};
