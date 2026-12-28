// oxlint-disable max-lines-per-function
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Products from '@/pages/products';
import useProducts from './useProducts';
import { useCartStore } from '@/store/cart';
import type { ProductDetailSuccessResponse } from '@/types/api-types';

vi.mock('@/store/cart', () => ({
  useCartStore: vi.fn(),
}));
vi.mock('./useProducts');

const mockProducts: ProductDetailSuccessResponse[] = [
  {
    id: 1,
    title: 'Fjallraven Backpack',
    price: 109.95,
    description: 'Everyday pack',
    category: "men's clothing",
    image: 'backpack.png',
  },
  {
    id: 2,
    title: 'Running Shoes',
    price: 79.5,
    description: 'Lightweight trainers',
    category: 'footwear',
    image: 'shoes.png',
  },
];

const addProductMock = vi.fn();
const removeProductMock = vi.fn();
let cartProductIds = new Set<number>();

describe('Products page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    cartProductIds = new Set<number>();

    vi.mocked(useCartStore).mockImplementation(((selector: (state: unknown) => unknown) =>
      selector({
        products: Array.from(cartProductIds).map((id) => ({ id })),
        addProduct: addProductMock,
        removeProduct: removeProductMock,
      })) as never);
  });

  it('shows loading placeholders while products are being fetched', () => {
    vi.mocked(useProducts).mockReturnValue({ fetching: true, data: null });

    render(<Products />);

    expect(screen.getByText(/everyday essentials/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /add to cart/i })).not.toBeInTheDocument();
  });

  it('shows an empty state when no product data is returned', () => {
    vi.mocked(useProducts).mockReturnValue({ fetching: false, data: null });

    render(<Products />);

    expect(screen.getByRole('heading', { name: /products page is empty/i })).toBeInTheDocument();
  });

  it('shows an error message when loading products fails', () => {
    vi.mocked(useProducts).mockReturnValue({
      fetching: false,
      data: { error: true, type: 'NETWORK_ERROR', message: 'Request failed' },
    });

    render(<Products />);

    expect(screen.getByRole('heading', { name: /could find products/i })).toBeInTheDocument();
    expect(screen.getByText(/request failed/i)).toBeInTheDocument();
  });

  it('renders product cards and item count when products load', () => {
    vi.mocked(useProducts).mockReturnValue({ fetching: false, data: mockProducts });

    render(<Products />);

    expect(screen.getByText('2 items')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /fjallraven backpack/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /running shoes/i })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /add to cart/i })).toHaveLength(2);
  });

  it('adds a product to the cart when clicking Add to cart', () => {
    vi.mocked(useProducts).mockReturnValue({ fetching: false, data: [mockProducts[0]] });
    render(<Products />);
    const button = screen.getByRole('button', { name: /add to cart/i });

    fireEvent.click(button);

    expect(addProductMock).toHaveBeenCalledTimes(1);
    expect(addProductMock).toHaveBeenCalledWith(
      expect.objectContaining({ id: 1, count: 1, overallPrice: 109.95 }),
    );
  });

  it('shows Remove from cart and removes the product when clicked again', () => {
    cartProductIds = new Set([1]);
    vi.mocked(useProducts).mockReturnValue({ fetching: false, data: [mockProducts[0]] });
    render(<Products />);
    const button = screen.getByRole('button', { name: /remove from cart/i });

    fireEvent.click(button);

    expect(removeProductMock).toHaveBeenCalledTimes(1);
    expect(removeProductMock).toHaveBeenCalledWith(1);
  });
});
