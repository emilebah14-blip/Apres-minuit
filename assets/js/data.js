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
    url: 'https://www.domaine-a-definir.ci'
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
      images: [],                        // [{ src: 'assets/img/produits/x.jpg', alt: '…', largeur: 800, hauteur: 1000 }]
      misEnAvant: false                  // true = affiché sur l'accueil
    }
    Aucun prix : le site sert uniquement à la découverte.
  */
  produits: [
    { id: 'infusion-01', categorie: 'infusions', nom: '[Nom de l\'infusion 01]', descriptionCourte: null, descriptionLongue: null, composition: null, origine: null, conseils: null, precautions: null, images: [], misEnAvant: true },
    { id: 'infusion-02', categorie: 'infusions', nom: '[Nom de l\'infusion 02]', descriptionCourte: null, descriptionLongue: null, composition: null, origine: null, conseils: null, precautions: null, images: [], misEnAvant: false },
    { id: 'infusion-03', categorie: 'infusions', nom: '[Nom de l\'infusion 03]', descriptionCourte: null, descriptionLongue: null, composition: null, origine: null, conseils: null, precautions: null, images: [], misEnAvant: false },
    { id: 'huile-01', categorie: 'huiles', nom: '[Nom de l\'huile 01]', descriptionCourte: null, descriptionLongue: null, composition: null, origine: null, conseils: null, precautions: null, images: [], misEnAvant: true },
    { id: 'huile-02', categorie: 'huiles', nom: '[Nom de l\'huile 02]', descriptionCourte: null, descriptionLongue: null, composition: null, origine: null, conseils: null, precautions: null, images: [], misEnAvant: false },
    { id: 'huile-03', categorie: 'huiles', nom: '[Nom de l\'huile 03]', descriptionCourte: null, descriptionLongue: null, composition: null, origine: null, conseils: null, precautions: null, images: [], misEnAvant: false },
    { id: 'miel-01', categorie: 'miels', nom: '[Nom du miel 01]', descriptionCourte: null, descriptionLongue: null, composition: null, origine: null, conseils: null, precautions: null, images: [], misEnAvant: true },
    { id: 'miel-02', categorie: 'miels', nom: '[Nom du miel 02]', descriptionCourte: null, descriptionLongue: null, composition: null, origine: null, conseils: null, precautions: null, images: [], misEnAvant: false },
    { id: 'miel-03', categorie: 'miels', nom: '[Nom du miel 03]', descriptionCourte: null, descriptionLongue: null, composition: null, origine: null, conseils: null, precautions: null, images: [], misEnAvant: false },
    { id: 'boisson-01', categorie: 'boissons', nom: '[Nom de la boisson 01]', descriptionCourte: null, descriptionLongue: null, composition: null, origine: null, conseils: null, precautions: null, images: [], misEnAvant: false },
    { id: 'boisson-02', categorie: 'boissons', nom: '[Nom de la boisson 02]', descriptionCourte: null, descriptionLongue: null, composition: null, origine: null, conseils: null, precautions: null, images: [], misEnAvant: false },
    { id: 'boisson-03', categorie: 'boissons', nom: '[Nom de la boisson 03]', descriptionCourte: null, descriptionLongue: null, composition: null, origine: null, conseils: null, precautions: null, images: [], misEnAvant: false }
  ]
};
