import { SearchContext } from '@/context/search-context';
import { useContext } from 'react';

function useSearchContext() {
  const ctx = useContext(SearchContext);

  if (!ctx) throw new Error('useSearchContext must be used inside SearchContextProvider');

  return ctx;
}

export default useSearchContext;
