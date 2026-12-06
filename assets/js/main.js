/* ==========================================================================
   APRÈS MINUIT — Script commun à toutes les pages
   - Génération de l'en-tête et du pied de page (une seule source de markup)
   - Menu mobile accessible (aria-expanded, Échap, clic extérieur)
   - En-tête transparent sur le hero de l'accueil, opaque au défilement
   - Apparition des éléments au défilement
   - Liens WhatsApp construits depuis les coordonnées de data.js
   Expose quelques utilitaires dans window.AM pour les scripts de page.
   ========================================================================== */

(function () {
  'use strict';

  var DATA = window.AM_DATA || {};
  var AM = (window.AM = window.AM || {});

  /* ------------------------------------------------------------------------
     Utilitaires partagés
     ------------------------------------------------------------------------ */

  /** Échappe une chaîne pour l'insérer sans risque dans du HTML. */
  AM.echapper = function (valeur) {
    return String(valeur == null ? '' : valeur)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  /** Lit un paramètre de l'URL courante (ex. ?id=…). */
  AM.parametre = function (nom) {
    try {
      return new URLSearchParams(window.location.search).get(nom);
    } catch (e) {
      return null;
    }
  };

  /** Met à jour un paramètre d'URL sans recharger la page. */
  AM.majParametre = function (nom, valeur) {
    try {
      var url = new URL(window.location.href);
      if (valeur) {
        url.searchParams.set(nom, valeur);
      } else {
        url.searchParams.delete(nom);
      }
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (e) {
      // Certains navigateurs refusent replaceState en file:// : sans gravité.
    }
  };

  /** Indique si l'utilisateur préfère limiter les animations. */
  AM.mouvementReduit = function () {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  };

  /**
   * Construit le lien WhatsApp. Si le numéro n'est pas encore fourni,
   * renvoie vers la page Contact pour ne jamais produire de lien cassé.
   */
  AM.lienWhatsApp = function (message) {
    var numero = DATA.coordonnees && DATA.coordonnees.whatsapp;
    if (!numero) {
      return { href: 'contact.html#coordonnees', externe: false };
    }
    var texte = message ? '?text=' + encodeURIComponent(message) : '';
    return { href: 'https://wa.me/' + String(numero).replace(/\D/g, '') + texte, externe: true };
  };

  /** Icônes SVG en trait (couleur héritée via currentColor). */
  AM.icones = {
    lune: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20 13.6A8.2 8.2 0 1 1 10.4 4a6.4 6.4 0 0 0 9.6 9.6z"/><path d="M16.5 4.2l.5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5z" fill="currentColor" stroke="none"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 20l1.3-3.9A8.3 8.3 0 1 1 8.2 19z"/><path d="M9.2 8.6c.2-.5.5-.6.8-.6h.5l.8 1.9-.6.8c.5 1 1.3 1.8 2.3 2.3l.8-.6 1.9.8v.5c0 .4-.2.7-.6.9-.7.4-1.7.3-3-.5a8 8 0 0 1-2.7-2.7c-.6-1.1-.6-2.2-.2-2.8z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.6" r=".6" fill="currentColor"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M17 3h-2.6A4.4 4.4 0 0 0 10 7.4V10H7v3.6h3V21h3.6v-7.4h3l.6-3.6h-3.6V7.6a1 1 0 0 1 1-1H17z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.4 2.6 2.2 4.4 5 4.6"/></svg>'
  };

  /* ------------------------------------------------------------------------
     En-tête
     ------------------------------------------------------------------------ */

  /** Markup du logo (réutilisé dans l'en-tête et le pied de page). */
  function markupLogo() {
    return (
      '<a class="logo" href="index.html" aria-label="APRÈS MINUIT — retour à l\'accueil">' +
        '<span class="logo__pastille" aria-hidden="true">' +
          // Logo de la marque ; à défaut, la lune dessinée en SVG
          ((DATA.site || {}).logo
            ? '<img src="' + AM.echapper(DATA.site.logo) + '" alt="" width="46" height="46" decoding="async">'
            : AM.icones.lune) +
        '</span>' +
        '<span class="logo__texte" aria-hidden="true">' +
          '<span class="logo__apres">APRÈS</span>' +
          '<span class="logo__minuit">minuit</span>' +
        '</span>' +
      '</a>'
    );
  }

  /** Liste de liens de navigation ; le lien de la page courante est marqué. */
  function markupLiens(pageActive, classeLien) {
    return (DATA.navigation || []).map(function (item) {
      var actif = item.id === pageActive;
      return (
        '<li><a class="' + classeLien + '" href="' + AM.echapper(item.url) + '"' +
        (actif ? ' aria-current="page"' : '') + '>' + AM.echapper(item.libelle) + '</a></li>'
      );
    }).join('');
  }

  function construireEntete(pageActive) {
    var header = document.createElement('header');
    header.className = 'site-header';
    header.innerHTML =
      '<div class="site-header__barre container">' +
        markupLogo() +
        '<nav class="nav-principale" aria-label="Navigation principale">' +
          '<ul class="nav-principale__liste">' + markupLiens(pageActive, 'nav-principale__lien') + '</ul>' +
        '</nav>' +
        '<a class="btn btn--contour-or site-header__cta" href="contact.html">Nous contacter</a>' +
        '<button class="burger" type="button" aria-expanded="false" aria-controls="menu-mobile" aria-label="Menu">' +
          '<span class="burger__barres" aria-hidden="true"></span>' +
        '</button>' +
      '</div>' +
      '<div class="menu-mobile" id="menu-mobile" hidden>' +
        '<nav class="container" aria-label="Navigation mobile">' +
          '<ul class="menu-mobile__liste">' + markupLiens(pageActive, 'menu-mobile__lien') + '</ul>' +
          '<a class="btn btn--or menu-mobile__cta" href="contact.html">Nous contacter</a>' +
        '</nav>' +
      '</div>';
    return header;
  }

  /** Comportement du menu mobile. */
  function initialiserMenu(header) {
    var bouton = header.querySelector('.burger');
    var panneau = header.querySelector('.menu-mobile');
    var ecranLarge = window.matchMedia('(min-width: 1020px)');

    function estOuvert() {
      return bouton.getAttribute('aria-expanded') === 'true';
    }

    function ouvrir() {
      bouton.setAttribute('aria-expanded', 'true');
      panneau.hidden = false;
      header.classList.add('menu-ouvert');
    }

    function fermer(rendreFocus) {
      if (!estOuvert()) return;
      bouton.setAttribute('aria-expanded', 'false');
      panneau.hidden = true;
      header.classList.remove('menu-ouvert');
      if (rendreFocus) bouton.focus();
    }

    bouton.addEventListener('click', function () {
      if (estOuvert()) {
        fermer(false);
      } else {
        ouvrir();
      }
    });

    // Échap : ferme et rend le focus au bouton
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && estOuvert()) fermer(true);
    });

    // Clic en dehors de l'en-tête : ferme
    document.addEventListener('click', function (e) {
      if (estOuvert() && !header.contains(e.target)) fermer(false);
    });

    // Le focus quitte l'en-tête (Tab au-delà du dernier lien) : ferme
    header.addEventListener('focusout', function (e) {
      if (estOuvert() && e.relatedTarget && !header.contains(e.relatedTarget)) fermer(false);
    });

    // Passage en affichage large : le panneau n'a plus lieu d'être
    var surChangement = function (mq) {
      if (mq.matches) fermer(false);
    };
    if (ecranLarge.addEventListener) {
      ecranLarge.addEventListener('change', surChangement);
    } else if (ecranLarge.addListener) {
      ecranLarge.addListener(surChangement);
    }
  }

  /** En-tête transparent au-dessus du hero, opaque dès que l'on défile. */
  function initialiserDefilement(header) {
    if (!document.body.classList.contains('entete-superpose')) return;
    header.classList.add('site-header--superpose');

    var enAttente = false;
    function maj() {
      header.classList.toggle('est-opaque', window.scrollY > 24);
      enAttente = false;
    }
    window.addEventListener('scroll', function () {
      if (!enAttente) {
        enAttente = true;
        window.requestAnimationFrame(maj);
      }
    }, { passive: true });
    maj();
  }

  /* ------------------------------------------------------------------------
     Pied de page
     ------------------------------------------------------------------------ */

  function construirePied() {
    var c = DATA.coordonnees || {};
    var wa = AM.lienWhatsApp('Bonjour APRÈS MINUIT,');

    var reseaux = (DATA.reseaux || []).map(function (r) {
      var icone = AM.icones[r.id] || '';
      // Tant que l'adresse n'est pas fournie, on affiche l'icône sans lien
      if (!r.url) {
        return (
          '<li><span class="reseau reseau--inactif" title="' + AM.echapper(r.nom) + ' : lien à venir">' +
            icone + '<span class="visually-hidden">' + AM.echapper(r.nom) + ' (lien à venir)</span>' +
          '</span></li>'
        );
      }
      return (
        '<li><a class="reseau" href="' + AM.echapper(r.url) + '" target="_blank" rel="noopener">' +
          icone + '<span class="visually-hidden">' + AM.echapper(r.nom) + ' (nouvel onglet)</span>' +
        '</a></li>'
      );
    }).join('');

    var navigation = (DATA.navigation || []).map(function (item) {
      return '<li><a href="' + AM.echapper(item.url) + '">' + AM.echapper(item.libelle) + '</a></li>';
    }).join('');

    var informations = (DATA.informations || []).map(function (item) {
      return '<li><a href="' + AM.echapper(item.url) + '">' + AM.echapper(item.libelle) + '</a></li>';
    }).join('');

    var footer = document.createElement('footer');
    footer.className = 'site-footer theme-noir';
    footer.innerHTML =
      '<div class="container">' +
        '<div class="site-footer__haut">' +
          '<div class="site-footer__marque">' +
            markupLogo() +
            '<p class="site-footer__phrase">' + AM.echapper((DATA.site || {}).phraseMarque) + '</p>' +
            '<ul class="site-footer__reseaux" aria-label="Réseaux sociaux">' + reseaux + '</ul>' +
          '</div>' +
          '<div class="site-footer__colonne">' +
            '<h2 class="site-footer__titre">Navigation</h2>' +
            '<ul class="site-footer__liens">' + navigation + '</ul>' +
          '</div>' +
          '<div class="site-footer__colonne">' +
            '<h2 class="site-footer__titre">Informations</h2>' +
            '<ul class="site-footer__liens">' + informations + '</ul>' +
          '</div>' +
          '<div class="site-footer__colonne">' +
            '<h2 class="site-footer__titre">Contact</h2>' +
            '<ul class="site-footer__liens site-footer__contact">' +
              '<li><span class="site-footer__cle">Téléphone</span> ' + AM.echapper(c.telephone) + '</li>' +
              '<li><span class="site-footer__cle">E-mail</span> ' + AM.echapper(c.email) + '</li>' +
              '<li><a href="' + AM.echapper(wa.href) + '"' + (wa.externe ? ' target="_blank" rel="noopener"' : '') + '>Écrire sur WhatsApp</a></li>' +
              '<li><a href="contact.html">Formulaire de contact</a></li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="site-footer__bas">' +
          '<p>© <span data-annee></span> APRÈS MINUIT. Tous droits réservés.</p>' +
          '<ul class="site-footer__legal">' +
            '<li><a href="mentions-legales.html">Mentions légales</a></li>' +
            '<li><a href="confidentialite.html">Politique de confidentialité</a></li>' +
          '</ul>' +
        '</div>' +
      '</div>';

    footer.querySelector('[data-annee]').textContent = new Date().getFullYear();
    return footer;
  }

  /* ------------------------------------------------------------------------
     Liens WhatsApp présents dans les pages ([data-whatsapp="message"])
     ------------------------------------------------------------------------ */

  AM.activerWhatsApp = function (racine) {
    (racine || document).querySelectorAll('[data-whatsapp]').forEach(function (lien) {
      var wa = AM.lienWhatsApp(lien.getAttribute('data-whatsapp'));
      lien.setAttribute('href', wa.href);
      if (wa.externe) {
        lien.setAttribute('target', '_blank');
        lien.setAttribute('rel', 'noopener');
      } else {
        lien.removeAttribute('target');
        lien.setAttribute('title', 'Numéro WhatsApp à communiquer : voir nos coordonnées');
      }
    });
  };

  /* ------------------------------------------------------------------------
     Apparition au défilement
     ------------------------------------------------------------------------ */

  var observateur = null;

  /** Observe les éléments .reveal d'un conteneur (utilisable après un rendu JS). */
  AM.reveler = function (racine) {
    var elements = (racine || document).querySelectorAll('.reveal:not(.est-visible)');
    if (!('IntersectionObserver' in window) || AM.mouvementReduit()) {
      elements.forEach(function (el) { el.classList.add('est-visible'); });
      return;
    }
    if (!observateur) {
      observateur = new IntersectionObserver(function (entrees) {
        entrees.forEach(function (entree) {
          if (entree.isIntersecting) {
            entree.target.classList.add('est-visible');
            observateur.unobserve(entree.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    }
    elements.forEach(function (el) { observateur.observe(el); });
  };

  /* ------------------------------------------------------------------------
     Démarrage
     ------------------------------------------------------------------------ */

  function demarrer() {
    var pageActive = document.body.getAttribute('data-page');

    var emplacementEntete = document.querySelector('[data-composant="entete"]');
    if (emplacementEntete) {
      var header = construireEntete(pageActive);
      emplacementEntete.replaceWith(header);
      initialiserMenu(header);
      initialiserDefilement(header);
    }

    var emplacementPied = document.querySelector('[data-composant="pied"]');
    if (emplacementPied) {
      emplacementPied.replaceWith(construirePied());
    }

    AM.activerWhatsApp(document);
    AM.reveler(document);
  }

  demarrer();
})();
