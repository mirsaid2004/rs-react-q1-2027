import { apiBase } from '@/helper/api';
import { sleep } from '@/helper/utils';
import type { ProductsResponse } from '@/types/api-types';
import { useEffect, useState } from 'react';

function useProducts() {
  const [fetching, setFetching] = useState(false);
  const [data, setData] = useState<ProductsResponse | null>(null);

  useEffect(() => {
    const abortController = new AbortController();

    (async function () {
      setFetching(true);

      await sleep(1000);

      const charactersData = await apiBase.getCharacters(abortController.signal);
      if (abortController.signal.aborted) return;

      setData(charactersData);
      setFetching(false);
    })();

    return () => {
      abortController.abort();
    };
  }, []);

  return { data, fetching };
}

export default useProducts;
