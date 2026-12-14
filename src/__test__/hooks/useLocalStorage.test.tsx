import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import useLocalStorage from '../../hooks/useLocalStorage';

type TestStorage = {
  city: string;
  count: number;
};

// oxlint-disable-next-line max-lines-per-function
describe('useLocalStorage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('returns null when a key is not present', () => {
    const { result } = renderHook(() => useLocalStorage<TestStorage>());

    const value = result.current.getItem('city');

    expect(value).toBeNull();
  });

  it('sets, gets, removes, and clears stored JSON values', () => {
    const { result } = renderHook(() => useLocalStorage<TestStorage>());

    act(() => {
      result.current.setItem('city', 'Tashkent');
      result.current.setItem('count', 3);
    });
    expect(result.current.getItem('city')).toBe('Tashkent');
    expect(result.current.getItem('count')).toBe(3);

    act(() => {
      result.current.removeItem('city');
    });
    expect(result.current.getItem('city')).toBeNull();
    expect(result.current.getItem('count')).toBe(3);

    act(() => {
      result.current.clear();
    });
    expect(result.current.getItem('count')).toBeNull();
  });

  it('throws SyntaxError when stored value contains invalid JSON', () => {
    localStorage.setItem('city', '{not-valid-json');
    const { result } = renderHook(() => useLocalStorage<TestStorage>());

    expect(() => result.current.getItem('city')).toThrow(SyntaxError);
  });
});
