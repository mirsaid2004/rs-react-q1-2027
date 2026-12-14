import { SavedLocationsContext } from '@/context/saved-locations-context';
import { useContext } from 'react';

function useSavedLocationsContext() {
  const ctx = useContext(SavedLocationsContext);

  if (!ctx) throw new Error('useSavedLocationsContext must be used inside SearchContextProvider');

  return ctx;
}

export default useSavedLocationsContext;
