import { useCallback } from 'react';

function useLocalStorage<TStorage extends Record<string, unknown>>() {
  const getItem = useCallback(<TKey extends keyof TStorage>(key: TKey) => {
    const value = localStorage.getItem(String(key));
    return value ? (JSON.parse(value) as TStorage[TKey]) : null;
  }, []);

  const setItem = useCallback(<TKey extends keyof TStorage>(key: TKey, value: TStorage[TKey]) => {
    localStorage.setItem(String(key), JSON.stringify(value));
  }, []);

  const removeItem = useCallback(<TKey extends keyof TStorage>(key: TKey) => {
    localStorage.removeItem(String(key));
  }, []);

  const clear = useCallback(() => {
    localStorage.clear();
  }, []);

  return { getItem, setItem, removeItem, clear };
}

export default useLocalStorage;
