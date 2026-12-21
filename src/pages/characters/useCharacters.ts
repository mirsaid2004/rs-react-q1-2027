import { apiBase } from '@/helper/api';
import { sleep } from '@/helper/utils';
import type { CharactersResponse } from '@/types/api-types';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';

function useCharacters() {
  const [params, setParams] = useSearchParams();
  const [fetching, setFetching] = useState(false);
  const [data, setData] = useState<CharactersResponse | null>(null);

  const name = params.get('search') || '';
  let page = params.get('page') ? Number(params.get('page')) : null;

  useEffect(() => {
    if (!page) {
      setParams((pre) => {
        pre.set('page', '1');
        return pre;
      });
    }

    const abortController = new AbortController();

    (async function () {
      setFetching(true);

      await sleep(1000);

      const charactersData = await apiBase.getCharacters(
        { name, page: page || 1 },
        abortController.signal,
      );
      if (abortController.signal.aborted) return;

      setData(charactersData);
      setFetching(false);
    })();

    return () => {
      abortController.abort();
    };
  }, [name, page, setParams]);

  return { data, fetching };
}

export default useCharacters;
