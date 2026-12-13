import type { Unit } from '@/types/api-types';
import { createContext, useState } from 'react';

type SearchContextValue = {
  unit: Unit;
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
    unit: 'celsius',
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
