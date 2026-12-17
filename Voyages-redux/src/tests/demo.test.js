import { describe, test, expect } from 'vitest'

/*
Pour lancer les tests : 
npm run test

Outils de test : 
import { describe, test, expect } from 'vitest';

describe : Permet de regrouper plusieurs tests
test : définit un test unitaire. Alias possible : it
expect : permet de vérifier le résultat attendu
beforeEach : exécute du code avant chaque test

Autres outils disponibles :
afterEach : exécute du code après chaque test
beforeAll : exécute du code une seule fois avant les tests
afterAll : exécute du code une seule fois après les tests
...

Résultats :
toBe : comparaison stricte
toEqual : compare deux objets ou tableaux
toBeNull : la valeur doit être null
toBeTrusthy : la valeur doit être true
toBeFalsy : la valeur doit être false
toContain : doit contenir une valeur dans un tableau ou dans une chaine
...

Les outils React Testing library :
render : Afficher un component
screen : Permet de rechercher des éléments 
userEvent : Simule un comportement utilisateur
                await user.click(button)
...
*/

describe('Exemples de tests unitaires', () => { // on regroupe un ensemble de tests

    test('Vérification de calcul', () => {
        const resultat = 2 + 3
        expect(resultat).toBe(5)
    })

    test('Vérification du contenu d\'un objet user', () => {
        const user = {
            username: 'Mathieu',
            role: 'admin'
        }

        expect(user.username).toBe('Mathieu')
        expect(user.role).toBe('admin')
    })

    test('Vérification de la présence d\'une valeur dans un tableau', () => {
        const roles = ['admin', 'user', 'commercial']

        expect(roles).toContain('admin')
    })

})