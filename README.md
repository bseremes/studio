# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Déploiement en local

Pour exécuter cette application localement, veuillez suivre les étapes ci-dessous :

1.  **Prérequis :** Assurez-vous d'avoir [Node.js](https://nodejs.org/) (version 18 ou supérieure) et npm installés sur votre machine.

2.  **Installer les dépendances :** Ouvrez votre terminal à la racine du projet et exécutez la commande suivante pour installer les paquets nécessaires :
    ```bash
    npm install
    ```

3.  **Configurer les variables d'environnement :**
    *   Créez un fichier nommé `.env.local` à la racine du projet.
    *   À l'intérieur de ce fichier, vous devez ajouter votre clé d'API de The Movie Database (TMDB). Vous pouvez en obtenir une gratuitement sur leur [site web](https://www.themoviedb.org/signup).
    ```
    TMDB_API_KEY=votre_cle_api_tmdb_ici
    ```
    Remplacez `votre_cle_api_tmdb_ici` par votre véritable clé.

4.  **Lancer le serveur de développement :**
    Une fois les dépendances installées et votre variable d'environnement configurée, vous pouvez démarrer le serveur de développement local :
    ```bash
    npm run dev
    ```

5.  **Ouvrir l'application :** Ouvrez votre navigateur et allez à l'adresse [http://localhost:9002](http://localhost:9002) pour voir l'application.
