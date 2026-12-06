/* ==========================================================================
   APRÈS MINUIT — Fiche produit (produit.html?id=…)
   Construit la fiche depuis data.js : fil d'Ariane, galerie, informations,
   boutons de contact et produits similaires.
   Dépend de data.js, main.js et produits.js.
   ========================================================================== */

(function () {
  'use strict';

  var DATA = window.AM_DATA || {};
  var AM = window.AM || {};
  var e = AM.echapper;

  var fiche = document.getElementById('fiche');
  if (!fiche) return;

  var produit = AM.produit(AM.parametre('id'));

  /* ------------------------------------------------------------------------
     Produit introuvable : message clair et retour au catalogue
     ------------------------------------------------------------------------ */
  if (!produit) {
    document.title = 'Produit introuvable | APRÈS MINUIT';
    var robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex';
    document.head.appendChild(robots);

    fiche.className = 'fiche fiche--introuvable';
    fiche.innerHTML =
      '<p class="surtitre">Fiche produit</p>' +
      '<h1 id="titre-page" class="fiche__titre">Produit introuvable</h1>' +
      '<p class="accroche">Ce produit n\'existe pas ou n\'est plus présenté. Découvrez l\'ensemble de notre sélection dans le catalogue.</p>' +
      '<a class="btn btn--rouge" href="produits.html">Voir le catalogue</a>';
    return;
  }

  var categorie = AM.categorie(produit.categorie);
  var nomCategorie = categorie ? categorie.nom : produit.categorie;

  /* ----- Titre et description de la page ----- */
  document.title = produit.nom + ' — ' + nomCategorie + ' | APRÈS MINUIT';
  var metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription && produit.descriptionCourte) {
    metaDescription.setAttribute('content', produit.descriptionCourte);
  }

  /* ----- Fil d'Ariane ----- */
  document.getElementById('fil-ariane').innerHTML =
    '<li><a href="index.html">Accueil</a></li>' +
    '<li><a href="produits.html">Nos produits</a></li>' +
    '<li><a href="produits.html?cat=' + encodeURIComponent(produit.categorie) + '">' + e(nomCategorie) + '</a></li>' +
    '<li><span aria-current="page">' + e(produit.nom) + '</span></li>';

  /* ----- Galerie ----- */
  function initialiserGalerie(conteneur) {
    var images = produit.images || [];

    // Sans photo : visuel principal et miniatures provisoires (décoratives)
    if (!images.length) {
      var miniaturesVides = '';
      for (var i = 2; i <= 4; i++) {
        miniaturesVides +=
          '<div class="galerie__miniature visuel visuel--vide ratio-1-1"><span class="visuel__libelle">Photo ' + i + '</span></div>';
      }
      conteneur.innerHTML =
        AM.visuelProduit(produit, { prioritaire: true }) +
        '<div class="galerie__miniatures" aria-hidden="true">' +
          '<div class="galerie__miniature visuel visuel--vide ratio-1-1" aria-current="true"><span class="visuel__libelle">Photo 1</span></div>' +
          miniaturesVides +
        '</div>';
      return;
    }

    conteneur.innerHTML =
      AM.visuelProduit(produit, { prioritaire: true, sizes: '(min-width: 900px) 45vw, 90vw' }) +
      (images.length > 1
        ? '<div class="galerie__miniatures" role="group" aria-label="Photos du produit">' +
            images.map(function (img, index) {
              return (
                '<button type="button" class="galerie__miniature visuel ratio-1-1" data-index="' + index + '"' +
                (index === 0 ? ' aria-current="true"' : '') + '>' +
                  '<img src="' + e(img.src) + '" alt="" width="160" height="160" loading="lazy" decoding="async">' +
                  '<span class="visually-hidden">Afficher la photo ' + (index + 1) + ' : ' + e(img.alt || produit.nom) + '</span>' +
                '</button>'
              );
            }).join('') +
          '</div>'
        : '');

    var principale = conteneur.querySelector('.visuel img');
    conteneur.querySelectorAll('button[data-index]').forEach(function (bouton) {
      bouton.addEventListener('click', function () {
        var img = images[Number(bouton.getAttribute('data-index'))];
        principale.src = img.src;
        principale.alt = img.alt || produit.nom;
        conteneur.querySelectorAll('button[data-index]').forEach(function (b) {
          b.removeAttribute('aria-current');
        });
        bouton.setAttribute('aria-current', 'true');
      });
    });
  }

  initialiserGalerie(document.getElementById('galerie'));

  /* ----- Informations ----- */
  document.getElementById('fiche-categorie').textContent = categorie ? categorie.singulier : produit.categorie;
  document.getElementById('titre-page').textContent = produit.nom;

  document.getElementById('fiche-description').innerHTML = produit.descriptionLongue
    ? '<p>' + e(produit.descriptionLongue) + '</p>'
    : '<p class="a-fournir">Description détaillée à fournir.</p>';

  /** Bloc d'information : texte fourni ou mention provisoire en italique. */
  function bloc(titre, valeur, classe) {
    var contenu = valeur
      ? '<p>' + e(valeur) + '</p>'
      : '<p class="a-fournir">[À communiquer]</p>';
    return (
      '<section class="fiche__bloc' + (classe ? ' ' + classe : '') + '">' +
        '<h2 class="fiche__bloc-titre">' + e(titre) + '</h2>' + contenu +
      '</section>'
    );
  }

  document.getElementById('fiche-blocs').innerHTML =
    bloc('Composition', produit.composition) +
    bloc('Origine', produit.origine) +
    bloc('Conseils d\'utilisation', produit.conseils) +
    bloc('Précautions', produit.precautions || DATA.precautionsGenerales, 'encadre');

  /* ----- Boutons de contact ----- */
  document.getElementById('fiche-demande').href = 'contact.html?produit=' + encodeURIComponent(produit.id);
  document.getElementById('fiche-whatsapp').setAttribute(
    'data-whatsapp',
    'Bonjour APRÈS MINUIT, je souhaite des informations sur le produit : ' + produit.nom
  );
  AM.activerWhatsApp(fiche);
  document.getElementById('fiche-actions').hidden = false;

  /* ----- Produits similaires : même catégorie d'abord, puis les autres ----- */
  var autres = (DATA.produits || []).filter(function (p) { return p.id !== produit.id; });
  var similaires = autres
    .filter(function (p) { return p.categorie === produit.categorie; })
    .concat(autres.filter(function (p) { return p.categorie !== produit.categorie; }))
    .slice(0, 3);

  if (similaires.length) {
    document.getElementById('similaires').innerHTML = similaires.map(function (p) {
      return AM.carteProduit(p, { niveau: 3 });
    }).join('');
    document.getElementById('section-similaires').hidden = false;
  }
})();
