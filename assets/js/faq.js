/* ==========================================================================
   APRÈS MINUIT — FAQ en accordéon accessible
   - Questions générées depuis data.js, regroupées par thème
   - <button aria-expanded aria-controls> + panneau role="region"
   - Une seule réponse ouverte à la fois
   - Clavier : Entrée/Espace (natif), ↑ ↓ pour passer d'une question à
     l'autre, Début/Fin pour aller à la première/dernière
   Dépend de data.js et main.js.
   ========================================================================== */

(function () {
  'use strict';

  var DATA = window.AM_DATA || {};
  var AM = window.AM || {};
  var e = AM.echapper;

  var conteneur = document.getElementById('faq');
  var sommaire = document.getElementById('faq-sommaire');
  if (!conteneur) return;

  var groupes = DATA.faq || [];

  /* ----- Rendu ----- */
  conteneur.innerHTML = groupes.map(function (groupe) {
    var items = groupe.questions.map(function (item, i) {
      var id = groupe.id + '-' + (i + 1);
      var lien = item.lien
        ? '<p><a class="lien-fleche" href="' + e(item.lien.url) + '">' + e(item.lien.texte) + '</a></p>'
        : '';
      // Réponse encore entre crochets = contenu à fournir (affichée en italique)
      var provisoire = /^\[.*\]$/.test(item.r);
      return (
        '<div class="accordeon__item">' +
          '<h3 class="accordeon__titre">' +
            '<button type="button" class="accordeon__bouton" id="q-' + id + '" aria-expanded="false" aria-controls="r-' + id + '">' +
              '<span>' + e(item.q) + '</span>' +
              '<span class="accordeon__icone" aria-hidden="true"></span>' +
            '</button>' +
          '</h3>' +
          '<div class="accordeon__panneau" id="r-' + id + '" role="region" aria-labelledby="q-' + id + '" hidden>' +
            '<p' + (provisoire ? ' class="a-fournir"' : '') + '>' + e(item.r) + '</p>' + lien +
          '</div>' +
        '</div>'
      );
    }).join('');

    return (
      '<section class="faq__groupe" id="theme-' + e(groupe.id) + '" aria-labelledby="titre-' + e(groupe.id) + '">' +
        '<h2 class="faq__theme" id="titre-' + e(groupe.id) + '">' + e(groupe.theme) + '</h2>' +
        '<div class="accordeon">' + items + '</div>' +
      '</section>'
    );
  }).join('');

  if (sommaire) {
    sommaire.innerHTML = groupes.map(function (groupe) {
      return '<li><a href="#theme-' + e(groupe.id) + '">' + e(groupe.theme) + '</a></li>';
    }).join('');
  }

  /* ----- Comportement ----- */
  var boutons = Array.prototype.slice.call(conteneur.querySelectorAll('.accordeon__bouton'));

  function basculer(bouton, ouvrir) {
    bouton.setAttribute('aria-expanded', String(ouvrir));
    document.getElementById(bouton.getAttribute('aria-controls')).hidden = !ouvrir;
  }

  boutons.forEach(function (bouton, index) {
    bouton.addEventListener('click', function () {
      var ouvrir = bouton.getAttribute('aria-expanded') !== 'true';
      // Une seule réponse ouverte : on referme toutes les autres
      boutons.forEach(function (autre) {
        if (autre !== bouton) basculer(autre, false);
      });
      basculer(bouton, ouvrir);
    });

    bouton.addEventListener('keydown', function (ev) {
      var cible = null;
      switch (ev.key) {
        case 'ArrowDown': cible = boutons[(index + 1) % boutons.length]; break;
        case 'ArrowUp': cible = boutons[(index - 1 + boutons.length) % boutons.length]; break;
        case 'Home': cible = boutons[0]; break;
        case 'End': cible = boutons[boutons.length - 1]; break;
      }
      if (cible) {
        ev.preventDefault();
        cible.focus();
      }
    });
  });
})();
