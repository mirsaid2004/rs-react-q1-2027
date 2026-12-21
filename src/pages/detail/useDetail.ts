import { apiBase } from '@/helper/api';
import { sleep } from '@/helper/utils';
import type { CharacterDetailResponse } from '@/types/api-types';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router';

function useDetail() {
  const params = useParams();
  const [fetching, setFetching] = useState(false);
  const [data, setData] = useState<CharacterDetailResponse | null>(null);

  const id = params.id;

  useEffect(() => {
    if (!id) return;
    const abortController = new AbortController();

    (async function () {
      setFetching(true);

      await sleep(1000);

      const charactersData = await apiBase.getCharacterDetail(id, abortController.signal);
      if (abortController.signal.aborted) return;

      setData(charactersData);
      setFetching(false);
    })();

    return () => {
      abortController.abort();
    };
  }, [id]);

  return { data, fetching };
}

export default useDetail;
