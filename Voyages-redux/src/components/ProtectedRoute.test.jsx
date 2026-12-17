import { describe, test, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react' 
// render() : affiche le component dans le faux navigateur (NodeJS)
// screen() : permet de rechercher un texte ou un élément affiché

import { Provider } from 'react-redux' // import du store
import { configureStore } from '@reduxjs/toolkit' // besoin du store durant le test
import { MemoryRouter, Routes, Route } from 'react-router-dom' // MemoryRouter permet de simuler un router
import ProtectedRoute from './ProtectedRoute'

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

function renderWithStore(authState) {
    const store = configureStore({
        // on simule le store redux
        reducer: {
            auth: () => authState,
        }
    })

    return render(
        <Provider store={store}>
            <MemoryRouter initialEntries={['/profile']}> {/* utilisateur essaie d'accéder à la page profil */}

                <Routes>
                    <Route 
                        path='/profile'
                        element={
                            <ProtectedRoute>
                                <h1>Page profil</h1>
                            </ProtectedRoute>
                        }
                    />
                    <Route 
                        path="/login"
                        element={
                            <h1>Page login</h1>
                        }
                    />
                </Routes>

            </MemoryRouter>
        </Provider>
    )

}

describe('Tests sur les routes protégées', () => {
    test('Affiche le contenu de la page profil si utilisateur connecté', () => {
        renderWithStore({
            user: {id: 1, username: 'Mathieu'},
            token: 'abc123'
        })

        expect(screen.getByText('Page profil')).toBeInTheDocument() // on vérifie l'affichage
    })

    test('Affiche le contenu de la redirection si utilisateur non connecté', () => {
        renderWithStore({
            user: null,
            token: null
        })

        expect(screen.getByText('Page login')).toBeInTheDocument() // on vérifie l'affichage
    })
})