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
  ]
};
