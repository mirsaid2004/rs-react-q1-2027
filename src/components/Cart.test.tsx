// oxlint-disable max-lines-per-function
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Cart from '@/components/Cart';
import type { CartState } from '@/store/cart';

const mocks = vi.hoisted(() => ({
  useCartStore: vi.fn(),
  increment: vi.fn(),
  decrement: vi.fn(),
  removeProduct: vi.fn(),
}));

vi.mock('@/store/cart', () => ({
  useCartStore: mocks.useCartStore,
}));

const sampleProducts: CartState['products'] = [
  {
    id: 1,
    title: 'Backpack',
    price: 20,
    count: 2,
    overallPrice: 40,
    description: 'Everyday pack',
    category: 'bags',
    image: 'backpack.png',
  },
  {
    id: 2,
    title: 'Shoes',
    price: 50,
    count: 1,
    overallPrice: 50,
    description: 'Running shoes',
    category: 'footwear',
    image: 'shoes.png',
  },
];

let storeProducts: CartState['products'] = [];

describe('Cart component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    storeProducts = [];

    mocks.useCartStore.mockImplementation(((selector: (state: unknown) => unknown) =>
      selector({
        products: storeProducts,
        increment: mocks.increment,
        decrement: mocks.decrement,
        removeProduct: mocks.removeProduct,
      })) as never);
  });

  it('renders nothing when the cart is empty', () => {
    storeProducts = [];

    const { container } = render(<Cart />);

    expect(container).toBeEmptyDOMElement();
  });

  it('displays items, combined quantity, and total price', () => {
    storeProducts = sampleProducts;

    render(<Cart />);

    expect(screen.getByRole('heading', { name: /your cart/i })).toBeInTheDocument();
    expect(screen.getByText('3 items')).toBeInTheDocument();
    expect(screen.getByText('Backpack')).toBeInTheDocument();
    expect(screen.getByText('Shoes')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /total/i })).toBeInTheDocument();
    expect(screen.getByText(/\$90\.00/)).toBeInTheDocument();
  });

  it('calls increment, decrement, and remove actions for the targeted product', () => {
    storeProducts = [sampleProducts[0]];
    render(<Cart />);

    fireEvent.click(screen.getByRole('button', { name: /increment product: backpack/i }));
    fireEvent.click(screen.getByRole('button', { name: /decrement product: backpack/i }));
    fireEvent.click(screen.getByRole('button', { name: /remove product backpack/i }));

    expect(mocks.increment).toHaveBeenCalledTimes(1);
    expect(mocks.increment).toHaveBeenCalledWith(1);
    expect(mocks.decrement).toHaveBeenCalledTimes(1);
    expect(mocks.decrement).toHaveBeenCalledWith(1);
    expect(mocks.removeProduct).toHaveBeenCalledTimes(1);
    expect(mocks.removeProduct).toHaveBeenCalledWith(1);
  });
});
