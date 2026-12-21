// oxlint-disable max-lines-per-function
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ENV } from '@/helper/env';
import * as utils from '@/helper/utils';
import { mockApiError, mockCharacterDetail } from '@/mocks/fixtures';
import { server } from '@/mocks/server';
import Characters from '@/pages/characters';

function LocationProbe() {
  const location = useLocation();
  return <div data-testid="search-query">{location.search}</div>;
}

function renderCharacters(initialEntry = '/characters?page=1') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/characters" element={<Characters />}>
          <Route path=":id" element={<div>Detail Outlet Content</div>} />
        </Route>
      </Routes>
      <LocationProbe />
    </MemoryRouter>,
  );
}

describe('Characters page', () => {
  beforeEach(() => {
    vi.spyOn(utils, 'sleep').mockResolvedValue(undefined);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('loads and displays characters from the API', async () => {
    renderCharacters();

    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
    expect(screen.getByText('Page 1 of 1')).toBeInTheDocument();
  });

  it('filters characters by search query and resets page to 1', async () => {
    const user = userEvent.setup();
    server.use(
      http.get(ENV.VITE_API_CHARACTERS, ({ request }) => {
        const name = new URL(request.url).searchParams.get('name') ?? '';
        if (name.toLowerCase() === 'morty') {
          return HttpResponse.json({
            info: { count: 1, pages: 1, next: '', prev: '' },
            results: [{ ...mockCharacterDetail, id: 2, name: 'Morty Smith' }],
          });
        }
        return HttpResponse.json({
          info: { count: 1, pages: 1, next: '', prev: '' },
          results: [mockCharacterDetail],
        });
      }),
    );
    renderCharacters('/characters?page=2');
    await screen.findByText('Rick Sanchez');

    await user.type(screen.getByPlaceholderText('Search character...'), 'Morty');
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    expect(await screen.findByText('Morty Smith')).toBeInTheDocument();
    const params = new URLSearchParams(screen.getByTestId('search-query').textContent ?? '');
    expect(params.get('search')).toBe('Morty');
    expect(params.get('page')).toBe('1');
  });

  it('shows an error state when the API returns 404', async () => {
    server.use(
      http.get(ENV.VITE_API_CHARACTERS, () => HttpResponse.json(mockApiError, { status: 404 })),
    );
    renderCharacters('/characters?search=nobody&page=1');

    expect(await screen.findByText('Could not Character')).toBeInTheDocument();
    expect(screen.getByText(mockApiError.error)).toBeInTheDocument();
  });

  it('opens the nested detail route while preserving search params', async () => {
    const user = userEvent.setup();
    renderCharacters('/characters?search=rick&page=1');

    await user.click(await screen.findByRole('link', { name: /rick sanchez/i }));

    await waitFor(() => {
      expect(screen.getByText('Detail Outlet Content')).toBeInTheDocument();
    });
    expect(screen.getByTestId('search-query')).toHaveTextContent('search=rick');
  });
});
