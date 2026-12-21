import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ENV } from '@/helper/env';
import * as utils from '@/helper/utils';
import { mockApiError } from '@/mocks/fixtures';
import { server } from '@/mocks/server';
import Detail from '@/pages/detail';

function LocationProbe() {
  const location = useLocation();
  return <div data-testid="detail-location">{`${location.pathname}${location.search}`}</div>;
}

function renderDetail(initialEntry = '/characters/1?search=rick&page=1') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/characters" element={<div>Characters List View</div>} />
        <Route path="/characters/:id" element={<Detail />} />
      </Routes>
      <LocationProbe />
    </MemoryRouter>,
  );
}

describe('Detail page', () => {
  beforeEach(() => {
    vi.spyOn(utils, 'sleep').mockResolvedValue(undefined);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders character attributes after loading', async () => {
    renderDetail();

    expect(await screen.findByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(screen.getByText('Earth (C-137)')).toBeInTheDocument();
    expect(screen.getByText('Citadel of Ricks')).toBeInTheDocument();

    const episodesCard = screen
      .getByText('Episodes')
      .closest('.detail--success__catalogs__catalog');
    expect(within(episodesCard as HTMLElement).getByText('1')).toBeInTheDocument();
  });

  it('renders error feedback and allows closing back to characters with query params', async () => {
    const user = userEvent.setup();
    server.use(
      http.get(`${ENV.VITE_API_CHARACTERS}/:id`, () =>
        HttpResponse.json(mockApiError, { status: 404 }),
      ),
    );
    renderDetail('/characters/999?search=rick&page=1');

    await user.click(await screen.findByRole('button', { name: /close detail page/i }));

    expect(screen.getByText('Characters List View')).toBeInTheDocument();
    expect(screen.getByTestId('detail-location')).toHaveTextContent(
      '/characters?search=rick&page=1',
    );
  });
});
