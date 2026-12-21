// oxlint-disable max-lines-per-function
import type { Page, Route } from '@playwright/test';
import { CharacterDetailSuccessResponse } from '../src/types/api-types';

function makeCharacter(
  id: number,
  name: string,
  status: 'Alive' | 'Dead' | 'unknown' = 'Alive',
  species = 'Human',
): CharacterDetailSuccessResponse {
  return {
    id,
    name,
    status,
    species,
    type: '',
    gender: 'Male',
    origin: { name: 'Earth (C-137)', url: 'https://rickandmortyapi.com/api/location/1' },
    location: { name: 'Citadel of Ricks', url: 'https://rickandmortyapi.com/api/location/3' },
    image: `https://rickandmortyapi.com/api/character/avatar/${id}.jpeg`,
    episode: ['https://rickandmortyapi.com/api/episode/1'],
    url: `https://rickandmortyapi.com/api/character/${id}`,
    created: '2017-11-04T18:48:46.250Z',
  };
}

export const PAGE_1_CHARACTERS = [
  makeCharacter(1, 'Rick Sanchez', 'Alive', 'Human'),
  makeCharacter(2, 'Morty Smith', 'Alive', 'Human'),
];

export const PAGE_2_CHARACTERS = [
  makeCharacter(3, 'Summer Smith', 'Alive', 'Human'),
  makeCharacter(4, 'Beth Smith', 'Alive', 'Human'),
];

export async function mockCharacterApi(page: Page) {
  await page.route('**/api/character**', async (route: Route) => {
    const url = new URL(route.request().url());
    const pathname = url.pathname;

    const detailMatch = pathname.match(/\/api\/character\/(\d+)$/);
    if (detailMatch) {
      const id = Number(detailMatch[1]);
      const all = [...PAGE_1_CHARACTERS, ...PAGE_2_CHARACTERS];
      const found = all.find((c) => c.id === id);

      if (!found) {
        await route.fulfill({
          status: 404,
          contentType: 'application/json',
          body: JSON.stringify({ error: 'Character not found' }),
        });
        return;
      }

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(found),
      });
      return;
    }

    const name = (url.searchParams.get('name') ?? '').trim().toLowerCase();
    const pageParam = Number(url.searchParams.get('page') ?? '1');

    if (name) {
      const all = [...PAGE_1_CHARACTERS, ...PAGE_2_CHARACTERS];
      const matches = all.filter((c) => c.name.toLowerCase().includes(name));

      if (matches.length === 0) {
        await route.fulfill({
          status: 404,
          contentType: 'application/json',
          body: JSON.stringify({ error: 'There is nothing here' }),
        });
        return;
      }

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          info: { count: matches.length, pages: 1, next: '', prev: '' },
          results: matches,
        }),
      });
      return;
    }

    const results = pageParam === 2 ? PAGE_2_CHARACTERS : PAGE_1_CHARACTERS;
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        info: { count: 4, pages: 2, next: '', prev: '' },
        results,
      }),
    });
  });
}
