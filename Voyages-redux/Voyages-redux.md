- src/
    - api/
        - apiClient.js
    - app/
        - store.js
    - features/
        - auth/
            - authSlice.js
        - contact/
            - contactSlice.js

- Créer un ou plusieurs comptes
    - un compte admin (me demander de passer le compte concerné en admin)
    - un compte user

- Faire la page profil
    - On affiche les informations de l'utilisateur

- Mettre en place des restriction d'accès
    - une restriction si l'utilisateur n'est pas connecté
    - une restriction si l'utilisateur n'a pas le role "admin" (role: "admin")

- Restreindre l'accès au profil aux utilisateurs connectés

- Gérer le menu
    - user non connecté : Connexion, Inscription
    - user connecté : Profil, Déconnexion
    - user role admin : Administration (+ autant de lien ou sous page selon le besoin)

- Faire dans authSlice la déconnexion (reducers)

- Commencer le slice contactSlice

- Mettre en place un accès administration au role admin

# -----------
# CONTACT
# -----------

# POST /api/contact/store.php

    # Enregistrer une demande de contact.

    Token nécessaire : non obligatoire
    Rôle admin : non

    Si un token est envoyé, le message est lié à l’utilisateur connecté.

    Champs à fournir
    {
        "name": "Mathieu",
        "email": "mathieu@mail.fr",
        "subject": "Demande de contact",
        "message": "Bonjour..."
    }

    Contraintes
        name    obligatoire
        email   obligatoire
        subject obligatoire
        message obligatoire

# GET /api/contact/index.php

    Récupérer toutes les demandes de contact.

    Token nécessaire : oui
    Rôle admin : oui