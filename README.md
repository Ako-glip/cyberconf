# CyberConf – Les conférences

Application front-end développée avec React pour consulter les conférences et gérer leur contenu. Elle communique avec l'API fournie dans le cadre du projet, démarrée séparément avec Docker.

## Prérequis

- Node.js version 20.9 ou supérieure
- Docker Desktop installé et démarré

## Démarrer l'API

1. Créez un dossier nommé `api-cyberconf`.
2. Ajoutez-y le fichier `docker-compose.yml` fourni avec le sujet.
3. Depuis ce dossier, démarrez les services :

   ```bash
   docker compose up
   ```

4. La documentation de l'API est disponible à l'adresse http://localhost:4555.
5. Pour les tests locaux, le compte administrateur de démonstration est `admin` / `admin`.

## Démarrer l'application front-end

À la racine du projet, installez les dépendances puis lancez le serveur de développement :

```bash
npm install
npm run dev
```

L'application est accessible sur http://localhost:5173. L'adresse de l'API est centralisée dans le fichier `src/services/api.js`.

## Fonctionnalités

- Consultation de la liste des conférences et accès à leur fiche détaillée
- Affichage des dates au format français et des couleurs associées à chaque conférence
- Création de compte, connexion et déconnexion
- Conservation de la session dans le `localStorage`
- Navigation adaptée à l'état de connexion et au rôle de l'utilisateur, vérifié via `/isadmin`
- Protection des pages d'administration côté front-end
- Administration des conférences : création, modification et suppression
- Administration des utilisateurs : modification du type de compte
- Page 404 pour les URL inconnues et les conférences introuvables
- États de chargement, boutons désactivés pendant l'envoi et messages d'erreur lisibles
- Gestion des réponses 401 avec fermeture de session et redirection vers la page de connexion

## Organisation du projet

```
src/
├── components/     composants de l'interface (+ shared/ pour les composants partagés)
├── constants/      constantes, messages d'erreur et types d'utilisateur
├── context/        contexte d'authentification (session et rôle)
├── hooks/          hooks personnalisés (stockage local et données)
├── services/       communication avec l'API
├── utils/          formatage des dates et gestion des erreurs de formulaire
└── main.jsx        configuration des routes
```

## Choix techniques

- Vite pour le serveur de développement et React pour l'interface
- React Router pour la navigation
- CSS Modules pour isoler les styles des composants
- Une couche `services/` centralise les appels réseau : les composants n'utilisent pas directement `fetch`
- Un Context React partage l'état d'authentification dans l'application
- Les erreurs de l'API sont converties en objets `Error` contenant notamment `status`, `code` et `details`
