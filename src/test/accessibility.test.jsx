import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import App from '../App';
import IngredientButton from '../components/IngredientButton';
import Navigation from '../components/nav';

describe('basic accessibility support', () => {
    it('provides a skip link to the main landmark', () => {
        render(
            <MemoryRouter initialEntries={['/login']}>
                <App />
            </MemoryRouter>
        );

        expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute('href', '#main-content');
        expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
    });

    it('gives the cart navigation link an accessible name', () => {
        localStorage.setItem('user', JSON.stringify({ role: 'customer' }));

        render(
            <MemoryRouter>
                <Navigation />
            </MemoryRouter>
        );

        expect(screen.getByRole('link', { name: 'Cart' })).toHaveAttribute('href', '/cart');
    });

    it('exposes an ingredient button selection state to assistive technology', () => {
        render(
            <IngredientButton
                name="Aloe Vera"
                selected
                onClick={() => {}}
            />
        );

        expect(screen.getByRole('button', { name: 'Aloe Vera' })).toHaveAttribute('aria-pressed', 'true');
    });
});
