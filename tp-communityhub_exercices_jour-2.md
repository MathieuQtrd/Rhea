2 ème jour : 
------------
Gestion des évènements
    - Proposer un event (premium)
        - Formulaire :
            - Nom
            - distanciel | présentiel
            - gratuit | payant 
                - Si payant : 
                    - prix
            - Nombre maximum de participant
            - Date de début
            - Date de fin (la date de fin ne peut pas être le même jour que la date de début)
            - Image (optionnel)
            - Introduction (présentation de l'évènement)

    - Liste des event
        - listing type forum ou eboutique
        - possibilité de filtrer
        - au clic sur un event on passe sur une page détail
            - Sur cette page si utilisateur premium :
                - bouton pour s'inscrire
                    - si event payant : 
                        - paiement par stripe
                        - Pour information, le site reversera l'argent à l'oganisateur mais taxe de 10% sur les inscription pour le site
            - Si nombre limite de participant atteinte, un message au lieu du bouton
        - En dessous liste de message, tout le monde peut laisser un message (type forum)
            - un bouton modération pour l'organisateur qui souhaite que le message soit supprimé
                - le message n'est plus affiché en attente d'un admin qui valide ou non la suppression du message

    - Dashboard
        - Si premium
            - mes inscriptions en cours
                - mes inscriptions passées
            - mes evenements en cours
                - mes evenements passés
                    - possibilité de noter (j'aime, vote positif uniquement) l'organisateur
        - profil
            - affichage de l'argent générée + statistiques
                - un bouton pour demander le paiement de son argent