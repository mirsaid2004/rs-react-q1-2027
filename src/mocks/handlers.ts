import { http, HttpResponse } from 'msw';
import { ENV } from '@/helper/env';
import { mockApiError, mockCharacterDetail, mockCharactersResponse } from './fixtures';

const CHARACTERS_URL = ENV.VITE_API_CHARACTERS;

export const characterHandlers = [
  http.get(CHARACTERS_URL, ({ request }) => {
    const url = new URL(request.url);
    const name = (url.searchParams.get('name') ?? '').trim().toLowerCase();
    const page = Number(url.searchParams.get('page') ?? '1');

    if (Number.isNaN(page) || page < 1) {
      return HttpResponse.json(mockApiError, { status: 400 });
    }

    const filtered = name
      ? mockCharactersResponse.results.filter((c) => c.name.toLowerCase().includes(name))
      : mockCharactersResponse.results;

    if (filtered.length === 0) {
      return HttpResponse.json(mockApiError, { status: 404 });
    }

    return HttpResponse.json({
      info: {
        count: filtered.length,
        pages: 1,
        next: '',
        prev: '',
      },
      results: filtered,
    });
  }),

  http.get(`${CHARACTERS_URL}/:id`, ({ params }) => {
    const id = Number(params.id);

    if (Number.isNaN(id) || id <= 0) {
      return HttpResponse.json(mockApiError, { status: 400 });
    }

    if (id === 404) {
      return HttpResponse.json(mockApiError, { status: 404 });
    }

    return HttpResponse.json({
      ...mockCharacterDetail,
      id,
    });
  }),
];

export const handlers = [...characterHandlers];
