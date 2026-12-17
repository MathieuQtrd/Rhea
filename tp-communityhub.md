CommunityHub

Une plateforme communautaire permettant à des membres premium de créer des événements, proposer leurs compétences, échanger des messages et développer leur réseau.


npm create vite@latest communityhub


- React Router
npm install react-router-dom
    /
    /login
    /register
    /events
    /events/:id
    /dashboard
    /contacts
    /messages
    /skills
    /premium

- React Bootstrap (ou autre selon votre choix)
npm install react-bootstrap bootstrap
    main.jsx
        import 'bootstrap/dist/css/bootstrap.min.css';

- Redux Toolkit
npm install @reduxjs/toolkit react-redux

- React Hook Form
npm install react-hook-form
    Inscription
    Connexion
    Contact
    Création catégorie
    Création événement
    Premium
    Compétence
    Message

- Variables d'environnement (dans un fichier .env)
VITE_API_URL=https://qyklv804.webmo.me/communityhub_api
VITE_PROJECT_KEY=mathieu1_abc123

- Créer une chaine pour le VITE_PROJECT_KEY et me demander de l'ajouter à la base
- Les appels de l'api devront contenir cette information obligatoirement :
headers: {
            "X-Project-Key": import.meta.env.VITE_PROJECT_KEY
        }

- Lorsque vous avez créer un compte admin : me demander de le passer en statut admin

- Faire un repo gitHub dès le premier jour et me transmettre l'url !

Arborescence (exemple)

- src/
    - app/
        - store.js

    - features/
        - auth/
            - authSlice.js
        - ...
        - events/
        - contacts/
        - messages/
        - skills/
        - payments/

    - pages/
        - ContactsPage.jsx
        - CreateEventPage.jsx
        - DashboardPage.jsx
        - EventDetailsPage.jsx
        - EventsPage.jsx
        - HomePage.jsx
        - LoginPage.jsx
        - MessagesPage.jsx
        - MySkillPage.jsx
        - NotFoundPage.jsx
        - PremiumPage.jsx
        - RegisterPage.jsx
        - SkillsPage.jsx
        - ...

    - components/
        - categories/
            - CategoryForm.jsx
        - events/
            - EventCard.jsx
        - layout/
            - AppLayout.jsx
            - MainNavbar.jsx
        - skills/
            - SkillCard.jsx
        - ...

    - services/
        - api.js

    - routes/
        - Router.jsx ou depuis le fichier App.jsx
        - AdminRoute.jsx
        - ProtectedRoute.jsx
        - ...

    - main.jsx



