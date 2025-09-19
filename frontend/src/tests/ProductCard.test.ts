import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import ProductCard from '../components/ProductCard.vue';

describe('ProductCard', () => {
    it('renders product name', () => {
        const wrapper = mount(ProductCard, {
            props: {
                product: { id: '1', name: 'Test', description: 'desc', price: 9.99, image: '' }
            }
        });
        expect(wrapper.text()).toContain('Test');
    });
});