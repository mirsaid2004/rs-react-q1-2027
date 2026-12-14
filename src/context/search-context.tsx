import type { Units } from '@/types/global-types';
import { createContext, useState } from 'react';

export type SearchContextValue = {
  unit: Units;
  search: string;
  setValue: <TKey extends keyof Omit<SearchContextValue, 'setValue'>>(
    key: TKey,
    value: TKey extends 'unit' ? SearchContextValue['unit'] : string,
  ) => void;
};

export const SearchContext = createContext<SearchContextValue | null>(null);

export default function SearchProvider({ children }: { children: React.ReactNode }) {
  const [searchValue, setSearchValue] = useState<Pick<SearchContextValue, 'unit' | 'search'>>({
    search: '',
    unit: 'metric',
  });

  const setValue: SearchContextValue['setValue'] = (key, value) => {
    setSearchValue((pre) => ({ ...pre, [key]: value }));
  };

  return (
    <SearchContext value={{ search: searchValue.search, unit: searchValue.unit, setValue }}>
      {children}
    </SearchContext>
  );
}
