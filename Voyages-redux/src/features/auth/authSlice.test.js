import { describe, test, expect, beforeEach } from 'vitest'
import authReducer, { logout, loginUser } from './authSlice' // les outils que l'on va tester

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

describe('Tests sur authSlice', () => {

    test('Test sur l\'action logout', () => {
        beforeEach(() => { // avant chaque test
            localStorage.clear() // on vide le storage
        })

        // on test le logout
        const initialState = {
            // on crée un faux état redux
            user: { id: 1, username: 'adminname', role: 'admin' },
            token: '123456',
            status: 'succeeded',
            error: 'Erreur 123'
        }

        // on vérifie que logout supprime les informations
        const newState = authReducer(initialState, logout())
        // newState contient notre résultat

        expect(newState.user).toBeNull() // null
        expect(newState.token).toBeNull() // null
        expect(newState.error).toBeNull() // null
        expect(newState.status).toBe('waiting') // null
    })

    // connexion user
    test('Test sur loginUser', () => {
        // connexion réussie, Redux stocke correctement l'utilisateur et son token
        const initialState = {
            user: null,
            token: null,
            status: 'waiting',
            error: null
        } // user n'est pas encore connecté

        const user = {
            id: 1,
            username: 'adminame',
            role: 'admin',
            accessToken: 'admin123'
        } // user fictif

        const action = {
            type: loginUser.fulfilled.type, // ce qu'il s'est passé
            payload: user,
        } // action redux : connexion réussie

        const newState = authReducer(initialState, action)
        // initialState : l'état actuel
        // action: ce qu'il vient de se passer

        expect(newState.status).toBe('succeeded')
        expect(newState.user).toEqual(user)
        expect(newState.token).toBe('admin123')
    })

})