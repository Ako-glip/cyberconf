# CyberConf – Plateforme de conférences

CyberConf est une application front-end développée avec React. Elle permet de consulter les conférences, de découvrir leurs intervenants et de gérer leur contenu depuis un espace d'administration. L'application communique avec une API distincte, démarrée séparément à l'aide de Docker.

## Prérequis

Avant de commencer, vérifiez que les outils suivants sont installés :

- Node.js version 20.9 ou supérieure
- Docker Desktop, installé et démarré

## Démarrer l'API

1. Créez un dossier nommé `api-cyberconf`.
2. Placez-y le fichier `docker-compose.yml` fourni avec le sujet.
3. Ouvrez un terminal dans ce dossier et démarrez les services :

   ```bash
   docker compose up
   ```

4. Consultez la documentation de l'API à l'adresse http://localhost:4555.
5. Pour les essais en environnement local, un compte administrateur de démonstration est disponible : `admin` / `admin`.

## Démarrer l'application front-end

Depuis le dossier racine du projet, installez les dépendances puis lancez le serveur de développement :

```bash
npm install
npm run dev
```

L'interface est ensuite accessible à l'adresse http://localhost:5173. L'URL utilisée pour communiquer avec l'API est centralisée dans `src/services/api.js`.

## Fonctionnalités

- Parcourir la liste des conférences et consulter chaque fiche détaillée
- Découvrir les descriptions, les programmes, les dates et les intervenants
- Afficher les dates au format français et les couleurs propres à chaque conférence
- Créer un compte, se connecter et fermer sa session
- Conserver les informations de session dans le `localStorage`
- Adapter la navigation selon l'état de connexion et le rôle de l'utilisateur, vérifié via `/isadmin`
- Réserver l'accès aux pages d'administration aux comptes autorisés
- Administrer les conférences : création, modification et suppression
- Administrer les utilisateurs : modifier leur type de compte
- Afficher une page dédiée lorsque l'adresse demandée ou la conférence est introuvable
- Présenter des indicateurs de chargement et des messages d'erreur compréhensibles
- Gérer les réponses HTTP 401 en fermant la session et en redirigeant vers la connexion

## Organisation du projet

```
src/
├── components/     interface et composants partagés
├── constants/      constantes, messages d'erreur et types d'utilisateur
├── context/        contexte d'authentification et état de session
├── hooks/          hooks personnalisés pour les données et le stockage local
├── services/       fonctions de communication avec l'API
├── utils/          formatage des dates et gestion des erreurs de formulaire
└── main.jsx        configuration des routes de l'application
```

## Choix techniques

- **Vite** fournit le serveur de développement et **React** construit l'interface.
- **React Router** gère la navigation entre les différentes pages.
- **CSS Modules** permettent d'isoler les styles de chaque composant.
- Le dossier `services/` centralise les échanges avec l'API : les composants n'appellent pas directement `fetch`.
- Un contexte React partage les informations d'authentification dans l'ensemble de l'application.
- Les erreurs renvoyées par l'API sont converties en objets `Error`, avec notamment les propriétés `status`, `code` et `details`.

## Parcours dans l'application

La page d'accueil présente les conférences disponibles. Chaque carte permet d'ouvrir une fiche contenant les informations détaillées de l'événement. Les visiteurs peuvent créer un compte ou se connecter depuis la page dédiée. Les comptes disposant des droits administrateur accèdent en complément aux espaces de gestion des conférences et des utilisateurs.
