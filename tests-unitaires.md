## 1. Pourquoi faire des tests unitaires en React ?
-----------------------------------------------

Sur une application React, on crée des composants, des fonctions et des comportements. 
Les tests unitaires nous permettent de vérifier le bon fonctionnement de l'application.

    1. En cas de modification
    -------------------------
        Une modification pourrait provoquer un ou des bugs.

    2. Maintenance
    --------------
        Permet de tester l'application au fur et à mesure de son évolution
        De plus, les tests permettent de comprendre ce que le composant est censé faire.

    3. Gain de temps sur le long terme
    ----------------------------------
        Perte de temps au début pour mettre en place les tests
        Gain de temps par la suite 

## 2. Que teste-t-on en React ?
---------------------------
    - Un composant
    - Une intéraction utilisateur
        - action
        - validation de form
        - ...
    - Une fonction js


## 3. Les outils les plus utilisés pour mettre en place des test :
--------------------------------------------------------------
    - Jest (le plus utilisé)
        https://jestjs.io/docs/tutorial-react-native 

    - React Testing Library (recommandé par l'équipe React)
        https://testing-library.com/docs/react-testing-library/intro/
        
    - Vitest (cohérent avec Vite)
        https://vitest.dev/

    - Cypress | Playwright (simulation expérience utilisateur, ce ne sont pas des tests unitaires au sens propre)


## Pour installer vitest :
-----------------------
npm install -D vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event

- On crée un fichier 
src/setUpTests.js
    import '@testing-library/jest-dom/vitest';

- On rajoute le script test dans package.json

"scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview",
    "test": "vitest"
  },

- On rajoute la config dans vite.config.js

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom', // vitest exécute les tests dans NodeJs
    setupFiles: './src/setUpTests.js' // fichier exécuté avant chaque test
  }
})