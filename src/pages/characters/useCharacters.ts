import { apiBase } from '@/helper/api';
import { sleep } from '@/helper/utils';
import type { CharactersResponse } from '@/types/api-types';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';

function useCharacters() {
  const [params] = useSearchParams();
  const [fetching, setFetching] = useState(false);
  const [data, setData] = useState<CharactersResponse | null>(null);

  const name = params.get('search') || '';
  const page = Number(params.get('page') || 1);

  useEffect(() => {
    const abortController = new AbortController();

    (async function () {
      setFetching(true);
      await sleep(1000);

      const charactersData = await apiBase.getCharacters({ name, page }, abortController.signal);

      setData(charactersData);
      setFetching(false);
    })();

    return () => {
      abortController.abort();
    };
  }, [name, page]);

  return { data, fetching };
}

export default useCharacters;
