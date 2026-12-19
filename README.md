# MovieApp

## Description
MovieApp est une application web développée avec React permettant de rechercher des films et de consulter leurs informations.

## Technologies utilisées
- React
- JavaScript
- React Router DOM
- OMDb API
- Fetch API

## Installation et lancement du projet

### 1. Cloner le projet
```bash
git clone URL_DU_REPOSITORY
```

### 2. Accéder au dossier
```bash
cd projet
```

### 3. Installer les dépendances
```bash
npm install
```

### 4. Installer React Router
```bash
npm install react-router-dom
```

### 5. Configurer l'API
L'application utilise l'API OMDb pour récupérer les informations des films.

Créer une clé API sur :
https://www.omdbapi.com/apikey.aspx

Ajouter la clé API dans les fichiers concernés :
- Home.js
- Movies.js
- MovieDetails.js

```js
const API_KEY = "YOUR_API_KEY";
```

### 6. Lancer l'application
```bash
npm start
```

L'application sera accessible sur :
http://localhost:3000

## Fonctionnalités
- Afficher une liste de films.
- Rechercher des films par titre.
- Consulter les détails d'un film.
- Naviguer entre les différentes pages.


Fatima Zahra Abdelouahad
