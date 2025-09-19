import { setActivePinia, createPinia } from 'pinia';
import { describe, it, expect }from 'vitest';
import { useCartStore } from '../store/cart';

describe('Cart store', () => {
    it('adds items to cart', () => {
        setActivePinia(createPinia());
        const cart = useCartStore();
        cart.add({ id: '1', name: 'Test', price: 10 });
        expect(cart.items.length).toBe(1);
    });
});