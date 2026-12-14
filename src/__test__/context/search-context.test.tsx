import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SearchProvider from '../../context/search-context';
import useSearchContext from '../../hooks/useSearchContext';
import React from 'react';

describe('SearchContext & useSearchContext', () => {
  it('throws when useSearchContext is called outside SearchProvider', () => {
    expect(() => renderHook(() => useSearchContext())).toThrow(
      'useSearchContext must be used inside SearchContextProvider',
    );
  });

  it('provides initial state and updates search and unit values via setValue', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <SearchProvider>{children}</SearchProvider>
    );
    const { result } = renderHook(() => useSearchContext(), { wrapper });

    act(() => {
      result.current.setValue('search', 'Tashkent');
      result.current.setValue('unit', 'imperial');
    });

    expect(result.current.search).toBe('Tashkent');
    expect(result.current.unit).toBe('imperial');
  });
});
