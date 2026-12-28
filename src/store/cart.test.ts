import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useCartStore } from '@/store/cart';

vi.unmock('zustand');

const baseProduct = {
  id: 1,
  title: 'Backpack',
  price: 19.99,
  description: 'Everyday pack',
  category: 'bags',
  image: 'backpack.png',
};

describe('cart store actions', () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState({ products: [] });
  });

  it('does not add a duplicate product when addProduct is called with an existing id', () => {
    const item = { ...baseProduct, count: 1, overallPrice: 19.99 };
    useCartStore.getState().addProduct(item);

    useCartStore.getState().addProduct({ ...item, count: 5, overallPrice: 99.95 });

    const { products } = useCartStore.getState();
    expect(products).toHaveLength(1);
    expect(products[0]).toMatchObject({ id: 1, count: 1, overallPrice: 19.99 });
  });

  it('updates count and overallPrice on increment and removes the item when decremented from 1', () => {
    useCartStore.getState().addProduct({ ...baseProduct, count: 1, overallPrice: 19.99 });

    useCartStore.getState().increment(1);
    const afterIncrement = useCartStore.getState().products[0];
    useCartStore.getState().decrement(1);
    useCartStore.getState().decrement(1);

    expect(afterIncrement).toMatchObject({ count: 2, overallPrice: 39.98 });
    expect(useCartStore.getState().products).toEqual([]);
  });

  it('removes only the targeted product on removeProduct', () => {
    useCartStore.getState().addProduct({ ...baseProduct, id: 1, count: 1, overallPrice: 19.99 });
    useCartStore.getState().addProduct({ ...baseProduct, id: 2, count: 1, overallPrice: 19.99 });

    useCartStore.getState().removeProduct(1);

    expect(useCartStore.getState().products.map((p) => p.id)).toEqual([2]);
  });
});
