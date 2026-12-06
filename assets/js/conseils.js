/* ==========================================================================
   APRÈS MINUIT — Conseils et articles
   - conseils.html : liste des articles filtrable par thème (?theme=)
   - article.html  : article complet (?id=) et articles liés
   Dépend de data.js et main.js.
   ========================================================================== */

(function () {
  'use strict';

  var DATA = window.AM_DATA || {};
  var AM = window.AM || {};
  var e = AM.echapper;
  var articles = DATA.articles || [];

  /* ------------------------------------------------------------------------
     Utilitaires
     ------------------------------------------------------------------------ */
  function theme(id) {
    return (DATA.themesConseils || []).filter(function (t) { return t.id === id; })[0] || null;
  }

  function article(id) {
    return articles.filter(function (a) { return a.id === id; })[0] || null;
  }

  /** « 2026-11-18 » → « 18 novembre 2026 » */
  function formaterDate(iso) {
    try {
      return new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
        .format(new Date(iso + 'T12:00:00'));
    } catch (err) {
      return iso;
    }
  }

  /** Temps de lecture estimé (≈ 200 mots par minute). */
  function tempsLecture(a) {
    var texte = [a.chapo].concat((a.corps || []).map(function (b) {
      return b.texte || (b.items || []).join(' ');
    })).join(' ');
    return Math.max(1, Math.round(texte.split(/\s+/).length / 200));
  }

  function visuelArticle(a, ratio, prioritaire) {
    if (a.image) {
      return (
        '<div class="visuel ' + ratio + '">' +
          '<img src="' + e(a.image.src) + '" alt="' + e(a.image.alt || '') + '"' +
          ' width="' + (a.image.largeur || 1200) + '" height="' + (a.image.hauteur || 675) + '"' +
          (prioritaire ? '' : ' loading="lazy"') + ' decoding="async">' +
        '</div>'
      );
    }
    return '<div class="visuel visuel--vide ' + ratio + '"><span class="visuel__libelle">Photo à venir</span></div>';
  }

  /** Carte d'article (liste et articles liés). */
  function carteArticle(a, niveau) {
    var t = theme(a.theme);
    var n = niveau || 3;
    return (
      '<article class="carte carte-article">' +
        visuelArticle(a, 'ratio-16-9') +
        '<div class="carte__corps">' +
          '<p class="carte__categorie">' + e(t ? t.nom : a.theme) + '</p>' +
          '<h' + n + ' class="carte__titre">' +
            '<a class="carte__lien-principal" href="article.html?id=' + encodeURIComponent(a.id) + '">' + e(a.titre) + '</a>' +
          '</h' + n + '>' +
          '<p class="carte__texte">' + e(a.chapo) + '</p>' +
          '<p class="carte__meta"><time datetime="' + e(a.date) + '">' + e(formaterDate(a.date)) + '</time></p>' +
          '<span class="carte__lien lien-fleche" aria-hidden="true">Lire l\'article</span>' +
        '</div>' +
      '</article>'
    );
  }

  /* ------------------------------------------------------------------------
     Page Conseils : liste filtrable
     ------------------------------------------------------------------------ */
  function initialiserListe(grille) {
    var boutons = Array.prototype.slice.call(document.querySelectorAll('[data-filtre]'));
    var compteur = document.getElementById('articles-compteur');

    // Articles du plus récent au plus ancien
    var tries = articles.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });

    function afficher(idTheme, majUrl) {
      var liste = tries.filter(function (a) { return !idTheme || a.theme === idTheme; });
      grille.innerHTML = liste.length
        ? liste.map(function (a) { return carteArticle(a, 3); }).join('')
        : '<p class="liste-vide">Aucun article sur ce thème pour le moment.</p>';
      boutons.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-filtre') === idTheme));
      });
      if (compteur) compteur.textContent = liste.length + (liste.length > 1 ? ' articles' : ' article');
      if (majUrl) AM.majParametre('theme', idTheme);
    }

    boutons.forEach(function (bouton) {
      bouton.addEventListener('click', function () {
        afficher(bouton.getAttribute('data-filtre'), true);
      });
    });

    var initial = AM.parametre('theme');
    afficher(initial && theme(initial) ? initial : '', false);
  }

  /* ------------------------------------------------------------------------
     Page Article
     ------------------------------------------------------------------------ */

  /** Transforme les blocs de data.js en HTML (texte toujours échappé). */
  function rendreCorps(blocs) {
    return (blocs || []).map(function (b) {
      switch (b.type) {
        case 'h2': return '<h2>' + e(b.texte) + '</h2>';
        case 'h3': return '<h3>' + e(b.texte) + '</h3>';
        case 'citation': return '<blockquote><p>' + e(b.texte) + '</p></blockquote>';
        case 'liste':
        case 'liste-num':
          var balise = b.type === 'liste' ? 'ul' : 'ol';
          return '<' + balise + '>' + (b.items || []).map(function (item) {
            return '<li>' + e(item) + '</li>';
          }).join('') + '</' + balise + '>';
        default: return '<p>' + e(b.texte) + '</p>';
      }
    }).join('');
  }

  function initialiserArticle(conteneur) {
    var a = article(AM.parametre('id'));

    if (!a) {
      document.title = 'Article introuvable | APRÈS MINUIT';
      var robots = document.createElement('meta');
      robots.name = 'robots';
      robots.content = 'noindex';
      document.head.appendChild(robots);
      conteneur.innerHTML =
        '<div class="article__entete">' +
          '<p class="surtitre">Conseils</p>' +
          '<h1 id="titre-page" class="article__titre">Article introuvable</h1>' +
          '<p class="accroche">Cet article n\'existe pas ou a été retiré.</p>' +
          '<a class="btn btn--rouge article__retour" href="conseils.html">Voir tous les conseils</a>' +
        '</div>';
      return;
    }

    var t = theme(a.theme);
    document.title = a.titre + ' | Conseils APRÈS MINUIT';
    var metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) metaDescription.setAttribute('content', a.chapo);

    document.getElementById('fil-ariane').innerHTML =
      '<li><a href="index.html">Accueil</a></li>' +
      '<li><a href="conseils.html">Conseils</a></li>' +
      '<li><a href="conseils.html?theme=' + encodeURIComponent(a.theme) + '">' + e(t ? t.nom : a.theme) + '</a></li>' +
      '<li><span aria-current="page">' + e(a.titre) + '</span></li>';

    conteneur.innerHTML =
      '<header class="article__entete">' +
        '<p class="carte__categorie">' + e(t ? t.nom : a.theme) + '</p>' +
        '<h1 id="titre-page" class="article__titre">' + e(a.titre) + '</h1>' +
        '<p class="accroche">' + e(a.chapo) + '</p>' +
        '<p class="article__meta">' +
          '<time datetime="' + e(a.date) + '">' + e(formaterDate(a.date)) + '</time>' +
          '<span aria-hidden="true"> · </span>' + tempsLecture(a) + ' min de lecture' +
        '</p>' +
      '</header>' +
      '<div class="article__image">' + visuelArticle(a, 'ratio-16-9', true) + '</div>' +
      '<div class="article__contenu">' +
        (a.demo ? '<p class="article__demo" role="note">Contenu de démonstration, à relire et valider par la marque.</p>' : '') +
        '<div class="prose">' + rendreCorps(a.corps) + '</div>' +
        (a.precautions
          ? '<aside class="encadre article__precautions" aria-labelledby="precautions-titre">' +
              '<h2 class="encadre__titre" id="precautions-titre">Précautions</h2>' +
              '<p>' + e(a.precautions) + '</p>' +
            '</aside>'
          : '') +
      '</div>';

    /* ----- Articles liés : ceux indiqués, sinon même thème, puis récents ----- */
    var lies = (a.lies || []).map(article).filter(Boolean);
    articles.forEach(function (autre) {
      if (lies.length < 3 && autre.id !== a.id && lies.indexOf(autre) < 0 && autre.theme === a.theme) lies.push(autre);
    });
    articles.forEach(function (autre) {
      if (lies.length < 2 && autre.id !== a.id && lies.indexOf(autre) < 0) lies.push(autre);
    });
    lies = lies.slice(0, 3);

    if (lies.length) {
      document.getElementById('articles-lies').innerHTML = lies.map(function (l) { return carteArticle(l, 3); }).join('');
      document.getElementById('section-lies').hidden = false;
    }
  }

  var grille = document.getElementById('liste-articles');
  if (grille) initialiserListe(grille);

  var contenuArticle = document.getElementById('article');
  if (contenuArticle) initialiserArticle(contenuArticle);
})();
