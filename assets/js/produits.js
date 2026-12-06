/* ==========================================================================
   APRÈS MINUIT — Produits
   - Rendu des cartes produit (partagé : accueil, catalogue, fiche produit)
   - Produits mis en avant sur l'accueil (#produits-vedettes)
   - Catalogue filtrable (#catalogue)
   Dépend de data.js et main.js (chargés avant, en defer).
   ========================================================================== */

(function () {
  'use strict';

  var DATA = window.AM_DATA || {};
  var AM = (window.AM = window.AM || {});
  var e = AM.echapper;

  /** Retrouve une catégorie par son identifiant. */
  AM.categorie = function (id) {
    return (DATA.categories || []).filter(function (c) { return c.id === id; })[0] || null;
  };

  /** Retrouve un produit par son identifiant. */
  AM.produit = function (id) {
    return (DATA.produits || []).filter(function (p) { return p.id === id; })[0] || null;
  };

  /**
   * Markup du visuel d'un produit : la première image si elle existe,
   * sinon un aplat sable « Photo produit à venir ».
   */
  AM.visuelProduit = function (produit, options) {
    var opts = options || {};
    var image = (produit.images || [])[0];
    var classeRatio = opts.ratio || 'ratio-4-5';
    if (image) {
      return (
        '<div class="visuel ' + classeRatio + '">' +
          '<img src="' + e(image.src) + '"' +
          (image.srcset ? ' srcset="' + e(image.srcset) + '" sizes="' + e(opts.sizes || '(min-width: 1020px) 25vw, (min-width: 600px) 45vw, 90vw') + '"' : '') +
          ' alt="' + e(image.alt || produit.nom) + '"' +
          ' width="' + (image.largeur || 800) + '" height="' + (image.hauteur || 1000) + '"' +
          (opts.prioritaire ? '' : ' loading="lazy"') + ' decoding="async">' +
        '</div>'
      );
    }
    return (
      '<div class="visuel visuel--vide ' + classeRatio + '">' +
        '<span class="visuel__libelle">Photo produit à venir</span>' +
      '</div>'
    );
  };

  /**
   * Markup d'une carte produit.
   * options.niveau : niveau du titre (2 ou 3) selon la hiérarchie de la page
   * options.lien   : libellé du lien visuel (« Voir la fiche », « En savoir plus »)
   */
  AM.carteProduit = function (produit, options) {
    var opts = options || {};
    var niveau = opts.niveau || 3;
    var cat = AM.categorie(produit.categorie);
    var description = produit.descriptionCourte
      ? '<p class="carte__texte">' + e(produit.descriptionCourte) + '</p>'
      : '<p class="carte__texte a-fournir">Description courte à fournir.</p>';

    return (
      '<article class="carte carte-produit">' +
        AM.visuelProduit(produit) +
        '<div class="carte__corps">' +
          '<p class="carte__categorie">' + e(cat ? cat.singulier : produit.categorie) + '</p>' +
          '<h' + niveau + ' class="carte__titre">' +
            '<a class="carte__lien-principal" href="produit.html?id=' + encodeURIComponent(produit.id) + '">' + e(produit.nom) + '</a>' +
          '</h' + niveau + '>' +
          description +
          // Lien décoratif : la carte entière est déjà cliquable via le titre
          '<span class="carte__lien lien-fleche" aria-hidden="true">' + e(opts.lien || 'Voir la fiche') + '</span>' +
        '</div>' +
      '</article>'
    );
  };

  /* ------------------------------------------------------------------------
     Accueil : produits mis en avant
     ------------------------------------------------------------------------ */
  function afficherVedettes(conteneur) {
    var vedettes = (DATA.produits || []).filter(function (p) { return p.misEnAvant; }).slice(0, 3);
    if (!vedettes.length) {
      conteneur.innerHTML = '<p class="liste-vide">Sélection à venir.</p>';
      return;
    }
    conteneur.innerHTML = vedettes.map(function (p) {
      return AM.carteProduit(p, { niveau: 3, lien: 'En savoir plus' });
    }).join('');
  }

  /* ------------------------------------------------------------------------
     Catalogue : filtres par catégorie, sans rechargement
     ------------------------------------------------------------------------ */
  function initialiserCatalogue(grille) {
    var boutons = Array.prototype.slice.call(document.querySelectorAll('[data-filtre]'));
    var compteur = document.getElementById('catalogue-compteur');

    /** Ne garde qu'une catégorie connue (protège contre un ?cat= fantaisiste). */
    function categorieValide(id) {
      return id && AM.categorie(id) ? id : '';
    }

    function afficher(categorie, majUrl) {
      var liste = (DATA.produits || []).filter(function (p) {
        return !categorie || p.categorie === categorie;
      });

      grille.innerHTML = liste.length
        ? liste.map(function (p) { return AM.carteProduit(p, { niveau: 3 }); }).join('')
        : '<p class="liste-vide">Aucun produit dans cette catégorie pour le moment.</p>';

      boutons.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-filtre') === categorie));
      });

      // Compteur annoncé aux lecteurs d'écran (aria-live)
      if (compteur) {
        compteur.textContent = liste.length + (liste.length > 1 ? ' produits' : ' produit');
      }

      if (majUrl) AM.majParametre('cat', categorie);
    }

    boutons.forEach(function (bouton) {
      bouton.addEventListener('click', function () {
        afficher(bouton.getAttribute('data-filtre'), true);
      });
    });

    afficher(categorieValide(AM.parametre('cat')), false);
  }

  var vedettes = document.getElementById('produits-vedettes');
  if (vedettes) afficherVedettes(vedettes);

  var catalogue = document.getElementById('catalogue');
  if (catalogue) initialiserCatalogue(catalogue);
})();
