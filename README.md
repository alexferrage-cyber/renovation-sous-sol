# Rénovation du sous-sol

Tableau de bord statique pour GitHub Pages : décisions, tâches par pièce, planning, achats, mesures d’humidité et notes.

## Structure

- `index.html` : structure des six onglets.
- `project-data.js` : contenu du chantier à mettre à jour après les discussions.
- `app.js` : interactions, calcul de progression, sauvegarde locale et graphique RH.
- `styles.css` : mise en page ordinateur/mobile et impression.
- `manifest.webmanifest` et `favicon.svg` : installation possible sur l’écran d’accueil.

## Mise à jour du chantier

Les décisions communes sont centralisées dans `project-data.js`. Les identifiants des tâches et achats doivent rester stables afin de conserver les cases déjà cochées dans le navigateur.

Les cases, notes et mesures sont enregistrées uniquement dans `localStorage`. Elles ne sont jamais publiées dans le dépôt. Le bouton de sauvegarde permet de les exporter en JSON.

Le menu de sauvegarde accepte aussi un fichier `mise-a-jour-sous-sol-AAAA-MM-JJ.json`. Ce fichier remplace localement les décisions, tâches et achats tout en conservant le suivi personnel. Une mise à jour plus récente publiée sur GitHub reprend automatiquement la priorité.

## Publication GitHub Pages

1. Créer un dépôt public nommé `renovation-sous-sol` sur le compte `alexferrage-cyber`.
2. Placer tous les fichiers de ce dossier à la racine de la branche `main`.
3. Dans **Settings → Pages**, choisir **Deploy from a branch**, puis `main` et `/ (root)`.
4. L’adresse cible sera `https://alexferrage-cyber.github.io/renovation-sous-sol/`.

Le site n’utilise ni serveur, ni dépendance externe, ni base de données.

## Test local

Le site lui-même reste sans dépendance. Le test de fonctionnement utilise seulement `jsdom` :

```bash
npm install
npm test
```

Une version autonome, pratique pour un envoi ou une ouverture hors ligne, peut être générée avec `npm run build:single`.

Le fichier d’import des décisions se génère avec `npm run build:update`.
