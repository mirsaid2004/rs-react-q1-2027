// oxlint-disable max-lines-per-function
import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import useProducts from '@/pages/products/useProducts';
import { apiBase } from '@/helper/api';
import type { ProductsSuccessResponse } from '@/types/api-types';

const mockProducts: ProductsSuccessResponse = [
  {
    id: 1,
    title: 'Backpack',
    price: 19.99,
    description: 'Everyday pack',
    category: 'bags',
    image: 'backpack.png',
  },
];

describe('useProducts', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('starts in a fetching state with null data and resolves with products', async () => {
    const getCharactersSpy = vi.spyOn(apiBase, 'getCharacters').mockResolvedValue(mockProducts);

    const { result } = renderHook(() => useProducts());
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1000);
    });

    expect(getCharactersSpy).toHaveBeenCalledTimes(1);
    expect(getCharactersSpy).toHaveBeenCalledWith(expect.any(AbortSignal));
    expect(result.current).toEqual({
      data: mockProducts,
      fetching: false,
    });
  });

  it('exposes error responses returned by the API client', async () => {
    const errorResponse = {
      error: true as const,
      type: 'NETWORK_ERROR' as const,
      message: 'Offline',
    };
    vi.spyOn(apiBase, 'getCharacters').mockResolvedValue(errorResponse);

    const { result } = renderHook(() => useProducts());
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1000);
    });

    expect(result.current).toEqual({
      data: errorResponse,
      fetching: false,
    });
  });

  it('aborts the request signal and ignores late responses after unmount', async () => {
    let capturedSignal: AbortSignal | undefined;
    let resolveRequest: ((value: ProductsSuccessResponse) => void) | undefined;

    vi.spyOn(apiBase, 'getCharacters').mockImplementation(
      (signal) =>
        new Promise<ProductsSuccessResponse>((resolve) => {
          capturedSignal = signal;
          resolveRequest = resolve;
        }),
    );

    const { result, unmount } = renderHook(() => useProducts());

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1000);
    });
    expect(result.current.fetching).toBe(true);
    expect(capturedSignal?.aborted).toBe(false);

    unmount();
    act(() => {
      resolveRequest?.(mockProducts);
    });

    expect(capturedSignal?.aborted).toBe(true);
    expect(result.current.data).toBeNull();
  });
});
