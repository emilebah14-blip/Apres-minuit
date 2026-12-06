/* ==========================================================================
   APRÈS MINUIT — Formulaire de contact
   Quatre états : normal, envoi, envoyé, erreur.
   - Validation côté client (le formulaire est en novalidate)
   - Messages d'erreur en français reliés aux champs (aria-describedby)
   - Envoi en JSON vers POST /api/contact (serveur de test)
   - Mode dégradé si l'API est absente (site ouvert en file://, hébergement
     statique…) : le message n'est pas perdu, des alternatives sont proposées
   Dépend de data.js et main.js.
   ========================================================================== */

(function () {
  'use strict';

  var DATA = window.AM_DATA || {};
  var AM = window.AM || {};
  var e = AM.echapper;

  var form = document.getElementById('form-contact');
  if (!form) return;

  var alerte = document.getElementById('contact-alerte');
  var confirmation = document.getElementById('contact-confirmation');
  var bouton = form.querySelector('[type="submit"]');
  var libelleBouton = bouton.querySelector('.btn__libelle');
  var spinner = bouton.querySelector('.spinner');
  var DELAI_MAX_MS = 10000;

  /* ------------------------------------------------------------------------
     Coordonnées et préremplissage
     ------------------------------------------------------------------------ */

  // Coordonnées affichées depuis data.js ([data-coord="telephone"], etc.)
  document.querySelectorAll('[data-coord]').forEach(function (el) {
    var valeur = (DATA.coordonnees || {})[el.getAttribute('data-coord')];
    if (valeur) el.textContent = valeur;
  });

  // Arrivée depuis une fiche produit : contact.html?produit=identifiant
  var idProduit = AM.parametre('produit');
  var produit = (DATA.produits || []).filter(function (p) { return p.id === idProduit; })[0];
  if (produit) {
    form.elements.sujet.value = 'produit';
    form.elements.message.value = 'Bonjour, je souhaiterais avoir des informations sur le produit « ' + produit.nom + ' ».\n\n';
    form.elements.produit.value = produit.id;
  }

  /* ------------------------------------------------------------------------
     Règles de validation
     Chaque règle renvoie un message d'erreur, ou '' si la valeur est valide.
     ------------------------------------------------------------------------ */

  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /**
   * Numéro de téléphone (champ facultatif).
   * Renvoie '' si le numéro est acceptable, sinon un message d'erreur.
   */
  function validerTelephone(valeur) {
    return '';
  }

  var regles = {
    nom: function (v) {
      if (!v) return 'Veuillez indiquer votre nom et prénom.';
      if (v.length < 2) return 'Votre nom doit comporter au moins 2 caractères.';
      if (v.length > 100) return 'Votre nom ne doit pas dépasser 100 caractères.';
      return '';
    },
    email: function (v) {
      if (!v) return 'Veuillez indiquer votre adresse e-mail.';
      if (!EMAIL.test(v)) return 'Adresse e-mail invalide. Exemple : prenom.nom@exemple.com';
      return '';
    },
    telephone: function (v) {
      return v ? validerTelephone(v) : '';
    },
    sujet: function (v) {
      return v ? '' : 'Veuillez choisir un sujet.';
    },
    message: function (v) {
      if (!v) return 'Veuillez écrire votre message.';
      if (v.length < 10) return 'Votre message est un peu court (10 caractères minimum).';
      if (v.length > 5000) return 'Votre message ne doit pas dépasser 5000 caractères.';
      return '';
    },
    consentement: function (v, champ) {
      return champ.checked ? '' : 'Veuillez accepter la politique de confidentialité pour envoyer votre message.';
    }
  };

  /* ------------------------------------------------------------------------
     Affichage des erreurs
     ------------------------------------------------------------------------ */

  function afficherErreurChamp(nom, message) {
    var champ = form.elements[nom];
    var zone = document.getElementById(nom + '-erreur');
    if (!champ || !zone) return;
    zone.textContent = message;
    if (message) {
      champ.setAttribute('aria-invalid', 'true');
    } else {
      champ.removeAttribute('aria-invalid');
    }
  }

  function validerChamp(nom) {
    var champ = form.elements[nom];
    var message = regles[nom](String(champ.value || '').trim(), champ);
    afficherErreurChamp(nom, message);
    return message;
  }

  /** Bandeau d'alerte (role="alert") : vide = masqué. */
  function afficherAlerte(html) {
    alerte.innerHTML = html || '';
  }

  // Revalidation en direct, uniquement pour un champ déjà signalé en erreur
  Object.keys(regles).forEach(function (nom) {
    var champ = form.elements[nom];
    var evenement = champ.type === 'checkbox' || champ.tagName === 'SELECT' ? 'change' : 'input';
    champ.addEventListener(evenement, function () {
      if (champ.getAttribute('aria-invalid') === 'true') validerChamp(nom);
    });
  });

  /* ------------------------------------------------------------------------
     États du formulaire
     ------------------------------------------------------------------------ */

  function etatEnvoi(actif) {
    bouton.disabled = actif;
    form.classList.toggle('est-en-envoi', actif);
    form.setAttribute('aria-busy', String(actif));
    libelleBouton.textContent = actif ? 'Envoi en cours…' : 'Envoyer le message';
    spinner.hidden = !actif;
  }

  function etatEnvoye() {
    form.hidden = true;
    afficherAlerte('');
    confirmation.hidden = false;
    confirmation.focus();
  }

  function etatNormal() {
    form.reset();
    Object.keys(regles).forEach(function (nom) { afficherErreurChamp(nom, ''); });
    afficherAlerte('');
    confirmation.hidden = true;
    form.hidden = false;
    etatEnvoi(false);
    form.elements.nom.focus();
  }

  /** Erreurs de validation (client ou serveur) : bandeau + focus. */
  function etatErreurs(erreurs) {
    var premier = null;
    erreurs.forEach(function (err) {
      afficherErreurChamp(err.champ, err.message);
      if (!premier && form.elements[err.champ]) premier = form.elements[err.champ];
    });
    var n = erreurs.length;
    afficherAlerte(
      '<p><strong>' + (n > 1 ? n + ' champs sont à corriger.' : 'Un champ est à corriger.') + '</strong> ' +
      'Merci de vérifier les informations signalées ci-dessous.</p>'
    );
    if (premier) premier.focus();
  }

  /** Mode dégradé : l'API ne répond pas. Le contenu saisi est conservé. */
  function etatIndisponible() {
    var c = DATA.coordonnees || {};
    var wa = AM.lienWhatsApp('Bonjour APRÈS MINUIT, ' + form.elements.message.value.trim());
    var mail = c.email && c.email.indexOf('@') > 0
      ? ' ou par <a class="lien-texte" href="mailto:' + e(c.email) + '?subject=' + encodeURIComponent('Contact depuis le site') +
        '&body=' + encodeURIComponent(form.elements.message.value) + '">e-mail</a>'
      : '';
    afficherAlerte(
      '<p><strong>Le service d\'envoi est momentanément indisponible.</strong> ' +
      'Votre message n\'a pas été transmis, mais il est conservé dans le formulaire. ' +
      'Vous pouvez réessayer dans quelques instants, ou nous écrire sur ' +
      '<a class="lien-texte" href="' + e(wa.href) + '"' + (wa.externe ? ' target="_blank" rel="noopener"' : '') + '>WhatsApp</a>' +
      mail + '.</p>'
    );
    alerte.focus();
  }

  /* ------------------------------------------------------------------------
     Envoi
     ------------------------------------------------------------------------ */

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (bouton.disabled) return;

    // 1. Validation côté client
    var erreurs = [];
    Object.keys(regles).forEach(function (nom) {
      var message = validerChamp(nom);
      if (message) erreurs.push({ champ: nom, message: message });
    });
    if (erreurs.length) {
      etatErreurs(erreurs);
      return;
    }

    // 2. Site ouvert directement depuis le disque : aucune API joignable
    if (window.location.protocol === 'file:') {
      etatIndisponible();
      return;
    }

    // 3. Envoi vers l'API de test
    afficherAlerte('');
    etatEnvoi(true);

    var donnees = {
      nom: form.elements.nom.value.trim(),
      email: form.elements.email.value.trim(),
      telephone: form.elements.telephone.value.trim(),
      sujet: form.elements.sujet.value,
      message: form.elements.message.value.trim(),
      consentement: form.elements.consentement.checked,
      produit: form.elements.produit.value || null
    };

    var controleur = 'AbortController' in window ? new AbortController() : null;
    var minuteur = setTimeout(function () { if (controleur) controleur.abort(); }, DELAI_MAX_MS);

    fetch(form.getAttribute('action'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(donnees),
      signal: controleur ? controleur.signal : undefined
    })
      .then(function (reponse) {
        // Une réponse non JSON (404 d'un hébergement statique…) = API absente
        var type = reponse.headers.get('Content-Type') || '';
        if (type.indexOf('application/json') < 0) throw new Error('API indisponible');
        return reponse.json();
      })
      .then(function (resultat) {
        etatEnvoi(false);
        if (resultat && resultat.ok) {
          etatEnvoye();
        } else {
          etatErreurs((resultat && resultat.errors) || [{ champ: 'message', message: 'Une erreur est survenue. Merci de réessayer.' }]);
        }
      })
      .catch(function () {
        etatEnvoi(false);
        etatIndisponible();
      })
      .then(function () {
        clearTimeout(minuteur);
      });
  });

  document.getElementById('contact-nouveau').addEventListener('click', etatNormal);
})();
