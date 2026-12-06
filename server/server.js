/* ==========================================================================
   APRÈS MINUIT — Serveur de TEST (aucun usage en production)
   --------------------------------------------------------------------------
   - Sert les fichiers statiques du site (module http natif, sans dépendance)
   - Expose POST /api/contact qui SIMULE l'envoi d'un message :
       · validation des champs
       · délai artificiel d'environ 1 seconde
       · réponse JSON { ok: true } ou { ok: false, errors: [...] }
       · log en console et écriture dans server/messages.json
   Aucune base de données, aucun e-mail réellement envoyé.

   Lancement : npm start (ou npm run dev pour le rechargement automatique)
   Variables : PORT (3000 par défaut), HOST (localhost par défaut)
   ========================================================================== */

'use strict';

const http = require('node:http');
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || 'localhost';
const RACINE = path.resolve(__dirname, '..');
const FICHIER_MESSAGES = path.join(__dirname, 'messages.json');
const DELAI_SIMULE_MS = 1000;
const TAILLE_MAX_CORPS = 20 * 1024; // 20 Ko : largement suffisant pour un message

// Valeurs autorisées du champ « sujet » (à garder synchronisées avec contact.html)
const SUJETS = {
  produit: 'Information sur un produit',
  marque: 'Question sur la marque',
  partenariat: 'Partenariat',
  autre: 'Autre demande'
};

const TYPES_MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.woff2': 'font/woff2'
};

/* --------------------------------------------------------------------------
   Utilitaires de réponse
   -------------------------------------------------------------------------- */

const ENTETES_COMMUNS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin'
};

function repondreJson(res, statut, donnees) {
  const corps = JSON.stringify(donnees);
  res.writeHead(statut, {
    ...ENTETES_COMMUNS,
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(corps),
    'Cache-Control': 'no-store'
  });
  res.end(corps);
}

function echapperHtml(texte) {
  return String(texte).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

/** Petite page HTML de résultat (envoi du formulaire sans JavaScript). */
function repondrePageResultat(res, statut, titre, lignes) {
  const corps = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>${echapperHtml(titre)} | APRÈS MINUIT</title>
  <link rel="stylesheet" href="/assets/css/style.css">
</head>
<body>
  <main class="section theme-creme" style="min-height:100vh">
    <div class="container container--etroit">
      <h1 class="titre-section">${echapperHtml(titre)}</h1>
      <div class="texte" style="margin:24px 0 32px">${lignes.map((l) => `<p>${echapperHtml(l)}</p>`).join('')}</div>
      <a class="btn btn--rouge" href="/contact.html">Retour au formulaire</a>
    </div>
  </main>
</body>
</html>`;
  res.writeHead(statut, { ...ENTETES_COMMUNS, 'Content-Type': 'text/html; charset=utf-8' });
  res.end(corps);
}

/* --------------------------------------------------------------------------
   API : POST /api/contact
   -------------------------------------------------------------------------- */

/** Lit le corps de la requête en refusant les envois trop volumineux. */
function lireCorps(req) {
  return new Promise((resolve, reject) => {
    let taille = 0;
    const morceaux = [];
    req.on('data', (morceau) => {
      taille += morceau.length;
      if (taille > TAILLE_MAX_CORPS) {
        // On arrête de stocker, on laisse s'écouler le reste pour pouvoir répondre 413
        req.removeAllListeners('data');
        req.resume();
        reject(Object.assign(new Error('Corps trop volumineux'), { statut: 413 }));
        return;
      }
      morceaux.push(morceau);
    });
    req.on('end', () => resolve(Buffer.concat(morceaux).toString('utf8')));
    req.on('error', reject);
  });
}

/** Valide les champs ; renvoie la liste des erreurs (vide si tout est correct). */
function valider(d) {
  const erreurs = [];
  const texte = (v) => (typeof v === 'string' ? v.trim() : '');
  const nom = texte(d.nom);
  const email = texte(d.email);
  const telephone = texte(d.telephone);
  const message = texte(d.message);

  if (nom.length < 2 || nom.length > 100) {
    erreurs.push({ champ: 'nom', message: 'Veuillez indiquer votre nom et prénom (2 à 100 caractères).' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 254) {
    erreurs.push({ champ: 'email', message: 'Adresse e-mail invalide.' });
  }
  if (telephone && !/^[0-9+().\s-]{6,30}$/.test(telephone)) {
    erreurs.push({ champ: 'telephone', message: 'Numéro de téléphone invalide.' });
  }
  if (!Object.prototype.hasOwnProperty.call(SUJETS, d.sujet)) {
    erreurs.push({ champ: 'sujet', message: 'Veuillez choisir un sujet.' });
  }
  if (message.length < 10 || message.length > 5000) {
    erreurs.push({ champ: 'message', message: 'Votre message doit comporter entre 10 et 5000 caractères.' });
  }
  if (d.consentement !== true && d.consentement !== 'oui' && d.consentement !== 'true') {
    erreurs.push({ champ: 'consentement', message: 'Veuillez accepter la politique de confidentialité.' });
  }
  return erreurs;
}

// Les écritures sont enchaînées pour éviter que deux envois simultanés
// ne s'écrasent mutuellement dans messages.json.
let fileEcriture = Promise.resolve();

function enregistrerMessage(entree) {
  fileEcriture = fileEcriture.then(async () => {
    let messages = [];
    try {
      messages = JSON.parse(await fsp.readFile(FICHIER_MESSAGES, 'utf8'));
      if (!Array.isArray(messages)) messages = [];
    } catch {
      // Fichier absent ou illisible : on repart d'une liste vide
    }
    messages.push(entree);
    // Écriture atomique : fichier temporaire puis renommage
    const temporaire = FICHIER_MESSAGES + '.tmp';
    await fsp.writeFile(temporaire, JSON.stringify(messages, null, 2) + '\n', 'utf8');
    await fsp.rename(temporaire, FICHIER_MESSAGES);
  });
  return fileEcriture;
}

const attendre = (ms) => new Promise((r) => setTimeout(r, ms));

async function gererContact(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return repondreJson(res, 405, { ok: false, errors: [{ champ: null, message: 'Méthode non autorisée.' }] });
  }

  const type = String(req.headers['content-type'] || '');
  const depuisFormulaireHtml = type.startsWith('application/x-www-form-urlencoded');

  let donnees;
  try {
    const brut = await lireCorps(req);
    if (depuisFormulaireHtml) {
      donnees = Object.fromEntries(new URLSearchParams(brut));
    } else if (type.startsWith('application/json')) {
      donnees = JSON.parse(brut || '{}');
    } else {
      return repondreJson(res, 415, { ok: false, errors: [{ champ: null, message: 'Format de requête non pris en charge.' }] });
    }
    if (!donnees || typeof donnees !== 'object' || Array.isArray(donnees)) throw new Error('Corps invalide');
  } catch (err) {
    if (err.statut === 413) {
      res.setHeader('Connection', 'close');
      return repondreJson(res, 413, { ok: false, errors: [{ champ: null, message: 'Message trop volumineux.' }] });
    }
    return repondreJson(res, 400, { ok: false, errors: [{ champ: null, message: 'Requête invalide.' }] });
  }

  // Délai artificiel pour simuler un vrai service d'envoi
  await attendre(DELAI_SIMULE_MS);

  const erreurs = valider(donnees);
  if (erreurs.length) {
    console.log(`[contact] ✗ ${erreurs.length} erreur(s) de validation :`, erreurs.map((e) => e.champ).join(', '));
    if (depuisFormulaireHtml) {
      return repondrePageResultat(res, 422, 'Message non envoyé', erreurs.map((e) => e.message));
    }
    return repondreJson(res, 422, { ok: false, errors: erreurs });
  }

  const entree = {
    id: crypto.randomUUID(),
    recuLe: new Date().toISOString(),
    nom: donnees.nom.trim(),
    email: donnees.email.trim(),
    telephone: (donnees.telephone || '').trim() || null,
    sujet: SUJETS[donnees.sujet],
    produit: typeof donnees.produit === 'string' && donnees.produit ? donnees.produit.slice(0, 100) : null,
    message: donnees.message.trim()
  };

  try {
    await enregistrerMessage(entree);
  } catch (err) {
    console.error('[contact] Impossible d\'écrire messages.json :', err.message);
    return repondreJson(res, 500, { ok: false, errors: [{ champ: null, message: 'Erreur interne du serveur de test.' }] });
  }

  console.log(`[contact] ✓ Message reçu de ${entree.nom} <${entree.email}> — ${entree.sujet}${entree.produit ? ' (' + entree.produit + ')' : ''}`);

  if (depuisFormulaireHtml) {
    return repondrePageResultat(res, 200, 'Message envoyé', ['Merci pour votre message. Notre équipe vous répondra dans les meilleurs délais.']);
  }
  return repondreJson(res, 200, { ok: true });
}

/* --------------------------------------------------------------------------
   Fichiers statiques
   -------------------------------------------------------------------------- */

/** Chemin demandé → fichier sur le disque, ou null s'il est interdit. */
function resoudreFichier(cheminUrl) {
  let chemin;
  try {
    chemin = decodeURIComponent(cheminUrl);
  } catch {
    return null;
  }
  if (chemin.includes('\0')) return null;

  const segments = chemin.split('/').filter(Boolean);
  // Jamais de fichiers cachés (.git, .env…) ni du code serveur / dépendances
  if (segments.some((s) => s.startsWith('.'))) return null;
  if (['server', 'node_modules'].includes(segments[0])) return null;
  if (segments.length === 1 && ['package.json', 'package-lock.json'].includes(segments[0])) return null;

  const absolu = path.resolve(RACINE, '.' + path.posix.normalize('/' + segments.join('/')));
  // Protection contre la remontée d'arborescence (../)
  if (absolu !== RACINE && !absolu.startsWith(RACINE + path.sep)) return null;
  return absolu;
}

function envoyerFichier(req, res, fichier, statut) {
  const type = TYPES_MIME[path.extname(fichier).toLowerCase()] || 'application/octet-stream';
  res.writeHead(statut || 200, {
    ...ENTETES_COMMUNS,
    'Content-Type': type,
    'Cache-Control': 'no-cache'
  });
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(fichier).pipe(res);
}

function envoyer404(req, res) {
  const page404 = path.join(RACINE, '404.html');
  if (fs.existsSync(page404)) return envoyerFichier(req, res, page404, 404);
  res.writeHead(404, { ...ENTETES_COMMUNS, 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Page introuvable');
}

async function gererStatique(req, res, cheminUrl) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { ...ENTETES_COMMUNS, Allow: 'GET, HEAD' });
    return res.end();
  }

  let fichier = resoudreFichier(cheminUrl);
  if (!fichier) return envoyer404(req, res);

  try {
    let infos = await fsp.stat(fichier).catch(() => null);
    // URL propre : /produits → produits.html
    if (!infos && !path.extname(fichier)) {
      const avecHtml = fichier + '.html';
      infos = await fsp.stat(avecHtml).catch(() => null);
      if (infos) fichier = avecHtml;
    }
    // Dossier → index.html
    if (infos && infos.isDirectory()) {
      fichier = path.join(fichier, 'index.html');
      infos = await fsp.stat(fichier).catch(() => null);
    }
    if (!infos || !infos.isFile()) return envoyer404(req, res);
    envoyerFichier(req, res, fichier);
  } catch (err) {
    console.error('[statique]', err.message);
    res.writeHead(500, ENTETES_COMMUNS);
    res.end();
  }
}

/* --------------------------------------------------------------------------
   Routage
   -------------------------------------------------------------------------- */

const serveur = http.createServer((req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');

  if (pathname === '/api/contact') {
    gererContact(req, res).catch((err) => {
      console.error('[contact]', err);
      if (!res.headersSent) repondreJson(res, 500, { ok: false, errors: [{ champ: null, message: 'Erreur interne.' }] });
    });
    return;
  }
  if (pathname.startsWith('/api/')) {
    return repondreJson(res, 404, { ok: false, errors: [{ champ: null, message: 'Point d\'API inconnu.' }] });
  }
  gererStatique(req, res, pathname);
});

serveur.listen(PORT, HOST, () => {
  console.log(`\n  APRÈS MINUIT — serveur de test`);
  console.log(`  → http://${HOST}:${PORT}`);
  console.log(`  API factice : POST /api/contact (messages enregistrés dans server/messages.json)\n`);
});
