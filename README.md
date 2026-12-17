# CyberConf – Les conférences

Front React d'une application de consultation et de gestion de conférences, branché sur l'API fournie (Docker).

## Prérequis

- Node.js 20.9 ou plus
- Docker Desktop démarré

## Lancer l'API

1. Créer un dossier `api-cyberconf` contenant le `docker-compose.yml` du sujet.
2. Dans ce dossier : `docker compose up`
3. Documentation de l'API : http://localhost:4555
4. Compte administrateur : `admin` / `admin`

## Lancer le front

```bash
npm install
npm run dev
```

L'application est disponible sur http://localhost:5173. L'URL de l'API est définie une seule fois dans `src/services/api.js`.

## Fonctionnalités

- Accueil : liste des conférences (carte, date en français), lien vers la fiche
- Fiche d'une conférence : toutes les informations, couleurs de la conférence appliquées
- Connexion et inscription, token conservé dans le `localStorage`, déconnexion
- Navigation adaptée à l'état de connexion et au rôle (`/isadmin`)
- Routes admin protégées (redirection si non connecté ou non admin)
- Admin conférences : création, modification (même formulaire pré-rempli), suppression confirmée, intervenants dynamiques
- Admin utilisateurs : changement de type, bouton désactivé sur son propre compte
- Page 404 : URL inconnue et conférence inexistante
- Chargement, boutons désactivés pendant l'envoi, erreurs API lisibles, erreurs de validation sous les champs
- Erreur 401 : déconnexion et redirection vers la page de connexion

## Organisation du projet

```
src/
├── components/     un dossier par composant (+ shared/ pour les composants partagés)
├── constants/      messages d'erreur, types d'utilisateur
├── context/        AuthContext (token, login, rôle)
├── hooks/          useLocalStorage, useConferences, useConference, useUsers
├── services/       appels à l'API (api.js, auth.js, conferences.js, users.js)
├── utils/          formatDate, gestion des erreurs de formulaire
└── main.jsx        routes
```

## Choix techniques

- Vite + React Router, CSS Modules
- Les composants n'appellent jamais `fetch` : tout passe par `services/`
- L'état de connexion est partagé avec un Context
- Les erreurs de l'API sont converties en objets `Error` avec `status`, `code` et `details`
