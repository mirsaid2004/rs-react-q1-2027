import { fromCents, toCents } from '@/helper/price';
import type { ProductDetailSuccessResponse } from '@/types/api-types';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type CartState = {
  products: ({ overallPrice: number; count: number } & ProductDetailSuccessResponse)[];
};

type CartAction = {
  addProduct: (product: CartState['products'][number]) => void;
  removeProduct: (productId: number) => void;
  increment: (productId: number) => void;
  decrement: (productId: number) => void;
};

export const useCartStore = create<CartState & CartAction>()(
  persist(
    (set, get) => ({
      products: [],
      addProduct: (product) => {
        if (get().products.some((elem) => elem.id === product.id)) return;
        set({ products: [product, ...get().products] });
      },
      removeProduct: (id) => {
        set({ products: get().products.filter((elem) => elem.id !== id) });
      },
      increment: (id) => {
        set({
          products: get().products.map((elem) => {
            if (elem.id !== id) return elem;
            return {
              ...elem,
              count: elem.count + 1,
              overallPrice: fromCents((elem.count + 1) * toCents(elem.price)),
            };
          }),
        });
      },
      decrement: (id) => {
        set({
          products: get()
            .products.map((elem) => {
              if (elem.id !== id) return elem;
              if (elem.id === id && elem.count === 1) return null;
              return {
                ...elem,
                count: elem.count - 1,
                overallPrice: fromCents((elem.count - 1) * toCents(elem.price)),
              };
            })
            .filter((elem) => elem !== null),
        });
      },
    }),
    { name: 'cart-store', storage: createJSONStorage(() => localStorage) },
  ),
);
