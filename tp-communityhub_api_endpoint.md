https://qyklv804.webmo.me/communityhub_api


Headers
-------
Content-Type: application/json
X-Project-Key: cle_du_projet
headers['X-Auth-Token'] = token;


***************
***ENDPOINTS***
***************



----------------
Authentification
----------------
POST	/auth/register.php	Inscrire un utilisateur
POST	/auth/login.php	    Connecter un utilisateur
POST	/auth/logout.php	Déconnecter l’utilisateur connecté

POST	/auth/register.php	Inscrire un utilisateur
    {
        "pseudo": "mathieu",
        "email": "test@test.fr",
        "password": "password123",
        "avatar": "avatar.png",
        "lastname": "Dupont",
        "firstname": "Jean",
        "birthdate": "1990-05-12",
        "address": "10 rue de Paris",
        "postal_code": "75000",
        "city": "Paris",
        "phone": "0600000000",
        "user_status_id": 1
    }
- Envoie un mail de confirmation d’inscription.

---

POST	/auth/login.php	    Connecter un utilisateur
    {
        "login": "mathieu",
        "password": "password123"
    }



------------
Utilisateurs
------------
GET     /users/me.php	            Récupérer le profil connecté
GET	    /users/index.php	        Récupérer les utilisateurs du projet
POST    /users/update.php           Modifier un utilisateur (l'utilisateur ne peut pas modifier son statut)
POST    /users/update-status.php    Modifier le statut d'un utilisateur (uniquement si la demande est faite par un admin. L'admin ne peut pas modifier son propre statut)
POST    /users/like.php             Pour faire un +1 sur un organisateur (possible une seule fois par user pour un même organisateur)

POST    /users/update.php
    {
        "pseudo": "mathieu",
        "email": "mathieu@test.fr",
        "avatar": "avatar.png",
        "lastname": "Quittard",
        "firstname": "Mathieu",
        "birthdate": "1980-01-01",
        "address": "1 rue du truc",
        "postal_code": "75000",
        "city": "Paris",
        "phone": "0600000000",
        "password": ""
    }

---

POST    /users/update-status.php
    {
        "user_id": 5,
        "user_status_id": 2
    }

---

POST    /users/like.php
    {
        "liked_user_id": 2
    }
----------
Catégories
----------
GET     /categories/index.php   Récupérer les catégories d’événements du projet
POST    /categories/store.php   Créer une catégorie

POST    /categories/store.php   Créer une catégorie (admin uniquement)
    {
        "name": "jeu de société",
    }



----------
Événements
----------
GET	    /events/index.php	    Lister les événements
GET	    /events/show.php?id=1	Afficher le détail d’un événement
POST	/events/store.php	    Créer un événement premium
POST	/events/register.php	S’inscrire à un événement premium
POST	/events/message.php	    Ajouter un message sous un événement
POST    /events/update.php      Pour modifier un événement (uniquement le créateur initial ou un admin peut modifier)
GET	    /events/index.php	    Lister les événements
- Filtres possibles :
    /events/index.php?category_id=1
    /events/index.php?q=react
    /events/index.php?type=distanciel
    /events/index.php?price_type=gratuit
    /events/index.php?date_filter=upcoming
    /events/index.php?date_filter=past
    /events/index.php?creator_id=3
    /events/index.php?registered_user_id=3
    - Il est possible de combiner les filtres :
    /events/index.php?registered_user_id=5&date_filter=upcoming
    /events/index.php?creator_id=5&date_filter=past
    /events/index.php?registered_user_id=5&type=distanciel&date_filter=upcoming
    /events/index.php?creator_id=5&price_type=payant&category_id=2

---

POST	/events/store.php	    Créer un événement premium
    {
        "event_category_id": 1,
        "name": "Soirée jeux de rôle",
        "event_type": "presentiel",
        "price_type": "payant",
        "price": 15,
        "max_participants": 10,
        "start_date": "2026-07-01 18:00:00",
        "end_date": "2026-07-01 22:00:00",
        "image": "event.jpg",
        "introduction": "Une soirée découverte autour du jeu de rôle."
    }

    event_type : distanciel | presentiel
    price_type : gratuit | payant

---

POST	/events/register.php	S’inscrire à un événement premium
    {
        "event_id": 1,
        "payment_method": "stripe"
    }

    payment_method : stripe | cheque
- Envoie un mail de confirmation 

---

POST	/events/message.php	    Ajouter un message sous un événement
    {
        "event_id": 1,
        "message": "Bonjour, reste-t-il de la place ?"
    }

---

POST    /events/update.php
    {
        "event_id": 2,
        "event_category_id": 1,
        "name": "Scenario 1 D&D 5e",
        "event_type": "distanciel",
        "price_type": "payant",
        "price": 10,
        "max_participants": 5,
        "start_date": "2026-06-30 20:15:00",
        "end_date": "2026-07-01 20:15:00",
        "image": "https://image.com/image.png",
        "introduction": "Présentation de l'événement"
    }
---------
Paiements
---------
POST	/payments/premium.php	Passer premium
GET	    /payments/index.php	    Voir ses paiements

POST	/payments/premium.php	Passer premium
    {
        "payment_method": "stripe",
        "amount": 19.99
    }
    payment_method : stripe | cheque

- Envoie un mail de confirmation de paiement premium.



--------
Contacts
--------
GET	    /contacts/index.php     Lister ses contacts
POST	/contacts/store.php	    Envoyer une demande de contact
POST	/contacts/accept.php	Accepter une demande

POST	/contacts/store.php	    Envoyer une demande de contact
    {
        "receiver_id": 2
    }

---

POST	/contacts/accept.php	Accepter une demande
    {
        "contact_id": 1
    }



---------------
Messages privés
---------------
GET	    /messages/index.php	            Lister les messages reçus
GET	    /messages/index.php?type=sent	Lister les messages envoyés
POST	/messages/send.php	            Envoyer un message privé

POST	/messages/send.php	            Envoyer un message privé
    {
        "receiver_id": 2,
        "message": "Salut, ton événement m’intéresse."
    }

- Nécessite que les deux utilisateurs soient en contact accepté.



-----------
Compétences
-----------
GET	    /skills/index.php	        Lister les compétences proposées
GET	    /skills/index.php?user_id=5	Lister les compétences d'un utilisateur
POST	/skills/store.php	        Créer une compétence premium

POST	/skills/store.php	Créer une compétence premium
    {
        "title": "Animation atelier React",
        "description": "Je peux animer une journée d’initiation à React.",
        "daily_price": 250
    }