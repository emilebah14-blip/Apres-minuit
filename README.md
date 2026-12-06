# APRÈS MINUIT — site vitrine

Site vitrine de la marque ivoirienne **APRÈS MINUIT** (bien-être naturel : infusions, huiles,
miels, boissons).

- **Front** : HTML5, CSS3 et JavaScript vanilla. Pas de framework ni de bundler, aucune étape
  de build. Seule ressource externe : Google Fonts.
- **Backend de test** : un petit serveur Node.js (module `http` natif, aucune dépendance) qui
  sert les fichiers et simule l'envoi du formulaire de contact.

> ⚠️ **Le backend est factice.** Il ne sert qu'au développement et aux démonstrations : aucune
> base de données, aucun e-mail réellement envoyé. Les messages sont seulement affichés dans la
> console et enregistrés localement dans `server/messages.json`.

Le site ne vend rien : **aucun prix, aucun panier, aucun paiement**. Le catalogue sert
uniquement à la découverte.

## Arborescence

```
apres-minuit/
├── index.html              # Accueil
├── univers.html            # Notre univers (page éditoriale)
├── produits.html           # Catalogue filtrable (?cat=infusions|huiles|miels|boissons)
├── produit.html            # Fiche produit (?id=identifiant)
├── conseils.html           # Liste des conseils filtrable (?theme=…)
├── article.html            # Article de conseil (?id=identifiant)
├── faq.html                # FAQ en accordéon
├── contact.html            # Formulaire de contact (?produit=identifiant pour préremplir)
├── mentions-legales.html
├── confidentialite.html
├── 404.html                # Page introuvable (servie par le serveur de test)
├── robots.txt
├── sitemap.xml
├── assets/
│   ├── css/style.css       # Feuille unique : variables, composants, pages, responsive
│   ├── js/
│   │   ├── data.js         # ⭐ TOUTES les données de démo (à remplacer)
│   │   ├── main.js         # En-tête, pied de page, menu mobile, animations, WhatsApp
│   │   ├── produits.js     # Cartes produit, sélection de l'accueil, filtres du catalogue
│   │   ├── produit.js      # Fiche produit
│   │   ├── conseils.js     # Liste des conseils et page article
│   │   ├── faq.js          # Accordéon accessible
│   │   └── contact.js      # Validation et envoi du formulaire
│   └── img/                # logo/, illustrations/ (320w/640w + illustrations.json),
│                           # favicon.svg, og-image.jpg (image de partage)
├── server/
│   ├── server.js           # Serveur de test
│   └── messages.json       # Créé automatiquement, ignoré par Git
├── package.json
└── .gitignore
```

L'en-tête et le pied de page sont **écrits une seule fois** dans `main.js` et injectés dans
chaque page. Chaque page garde une version minimale dans un `<noscript>`. On n'utilise pas de
`fetch` de fichiers partiels, car il ne fonctionne pas quand le site est ouvert directement
depuis le disque (`file://`).

## Prérequis

- **Node.js 18.11 ou plus récent** (uniquement pour le serveur de test)
- Un navigateur récent

Aucune installation de dépendances n'est nécessaire : `npm install` est inutile.

## Lancement

```bash
npm start          # → http://localhost:3000
npm run dev        # idem, avec redémarrage automatique quand server.js change
```

Variables d'environnement facultatives : `PORT` (3000 par défaut) et `HOST` (`localhost` par
défaut).

Le site s'ouvre aussi **directement depuis `index.html`**, sans serveur. Dans ce cas, le
formulaire de contact passe en mode dégradé : il prévient que l'envoi est indisponible,
conserve le message saisi et propose WhatsApp (ou l'e-mail, une fois renseigné).

## API de test

### `POST /api/contact`

Corps JSON envoyé par le formulaire :

```json
{
  "nom": "Awa Koné",
  "email": "awa@exemple.ci",
  "telephone": "+225 07 00 00 00 00",
  "sujet": "produit",
  "message": "Bonjour, je souhaite des informations…",
  "consentement": true,
  "produit": "miel-01"
}
```

| Champ          | Règle                                                          |
| -------------- | -------------------------------------------------------------- |
| `nom`          | obligatoire, 2 à 100 caractères                                |
| `email`        | obligatoire, format e-mail                                     |
| `telephone`    | facultatif, chiffres, espaces et `+ ( ) . -` (6 à 30)          |
| `sujet`        | `produit`, `marque`, `partenariat` ou `autre`                  |
| `message`      | obligatoire, 10 à 5000 caractères                              |
| `consentement` | doit valoir `true`                                             |
| `produit`      | facultatif (identifiant du produit)                            |

Le serveur attend environ **1 seconde** avant de répondre, pour simuler un vrai service.

| Statut | Réponse                                                                       |
| ------ | ----------------------------------------------------------------------------- |
| 200    | `{ "ok": true }`. Le message est loggé et ajouté à `server/messages.json`.    |
| 422    | `{ "ok": false, "errors": [{ "champ": "email", "message": "…" }] }`           |
| 400    | Corps illisible (JSON invalide)                                               |
| 413    | Corps de plus de 20 Ko                                                        |
| 405    | Méthode autre que `POST`                                                      |

Le formulaire HTML pointe aussi vers `/api/contact`. Sans JavaScript, il est envoyé en
`application/x-www-form-urlencoded` et le serveur répond par une page HTML de confirmation.

Test rapide en ligne de commande :

```bash
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"nom":"Test","email":"test@exemple.ci","sujet":"autre","message":"Message de test","consentement":true}'
```

Pour une mise en production, `server/` est à remplacer par un vrai service d'envoi (fonction
serverless, service de formulaires, back-office…). Le front n'a besoin que d'une URL qui accepte
le même JSON et renvoie `{ ok, errors }` : il suffit de modifier l'attribut `action` du
formulaire dans `contact.html`.

## Remplacer les contenus

Tout se trouve dans **`assets/js/data.js`**. Les placeholders sont entre crochets : une
recherche sur `[` dans le projet les liste tous.

- **Coordonnées** (`coordonnees`) : téléphone, e-mail, adresse, horaires et numéro WhatsApp. Le
  numéro s'écrit au format international en chiffres, par exemple `2250700000000`. Tant qu'il
  vaut `null`, les boutons WhatsApp renvoient vers la page Contact.
- **Réseaux sociaux** (`reseaux`) : il suffit de renseigner `url`. Les icônes deviennent alors
  des liens.
- **Produits** (`produits`) : nom, descriptions, composition, origine, conseils, précautions,
  images et `misEnAvant` (sélection de l'accueil). Les images vont dans
  `assets/img/produits/`.
- **Articles** (`articles`) : passer `demo` à `false` une fois le texte validé.
- **FAQ** (`faq`).
- **URL du site** (`site.url`) : à reporter aussi dans les balises `canonical` / `og:url` des
  pages HTML, dans `robots.txt` et dans `sitemap.xml` (rechercher `domaine-a-definir`).

## Contenus à fournir par la marque

- [x] Logo (PNG) : intégré dans la pastille de l'en-tête et du pied de page
- [ ] Logo en SVG (plus net aux petites tailles) et favicon dérivé du logo
- [x] Photos de la maquette : hero, « La marque », « Conseils », catégories Infusions et
      Boissons, produits « Infusion Rose » et « Flacon aux racines »
- [ ] Photos restantes : catégories Huiles et Miels (4/5), autres produits (4/5, plusieurs
      vues par produit), pages Notre univers, articles (16/9)
- [ ] Photos en plus haute définition (les illustrations actuelles font 640 px de large au
      maximum, un peu juste pour les écrans haute densité)
- [ ] Nom, descriptions courte et longue, composition, origine, conseils d'utilisation et
      précautions de chaque produit (12 emplacements prévus, 3 par catégorie ; seuls
      « Infusion Rose » et « Flacon aux racines » ont déjà un nom)
- [ ] Liste réelle des produits et choix des 3 produits mis en avant sur l'accueil
- [ ] Coordonnées : téléphone, e-mail, adresse, horaires, numéro WhatsApp
- [ ] Liens des réseaux sociaux (Instagram, Facebook, TikTok)
- [ ] Récit de la marque (origine du nom, création, fondatrice ou fondateur), savoir-faire
      (sélection, préparation, conditionnement), partenaires locaux
- [ ] Validation des textes de marque proposés (accueil, univers, engagements)
- [ ] Relecture et validation des 6 articles de démonstration et du texte de précautions
      générales
- [ ] Réponses de la FAQ : lieu de préparation, points de vente, livraison (modalités, zones,
      délais), présentation de l'équipe
- [ ] Mentions légales : raison sociale, forme juridique, capital, RCCM, NCC, siège, directeur
      ou directrice de la publication, hébergeur, juridiction compétente
- [ ] Politique de confidentialité : responsable du traitement, durée de conservation,
      prestataires, contact pour l'exercice des droits
- [ ] Nom de domaine définitif
- [ ] Validation juridique des pages légales par un professionnel

## Qualité

- **Responsive** mobile-first, vérifié à 360, 768, 1024 et 1440 px, sans débordement
  horizontal. Les cibles tactiles font au moins 44 px.
- **Accessibilité** : HTML sémantique, un seul `h1` par page, lien « Aller au contenu », focus
  visible, menu mobile et accordéon pilotés par `aria-expanded`, filtres en `aria-pressed`,
  compteurs annoncés (`aria-live`), erreurs de formulaire reliées aux champs
  (`aria-describedby`, `aria-invalid`, bandeau `role="alert"`), contrastes WCAG AA. Les
  animations sont désactivées sous `prefers-reduced-motion`.
- **SEO** : `<title>` et `<meta name="description">` uniques, Open Graph, `lang="fr"`,
  `sitemap.xml`, `robots.txt`, JSON-LD `Organization` sur l'accueil.
- **Performance** : aucune bibliothèque, polices chargées sans bloquer le rendu
  (`display=swap`), scripts en `defer`, images en `loading="lazy"` avec dimensions réservées.
