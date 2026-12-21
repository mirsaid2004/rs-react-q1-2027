import {
  CharacterStatus,
  type CharacterDetailSuccessResponse,
  type CharactersSuccessResponse,
  type RequestErrorResponse,
} from '@/types/api-types';

export const mockCharacterDetail: CharacterDetailSuccessResponse = {
  id: 1,
  name: 'Rick Sanchez',
  status: CharacterStatus.Alive,
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: {
    name: 'Earth (C-137)',
    url: 'https://rickandmortyapi.com/api/location/1',
  },
  location: {
    name: 'Citadel of Ricks',
    url: 'https://rickandmortyapi.com/api/location/3',
  },
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  episode: ['https://rickandmortyapi.com/api/episode/1'],
  url: 'https://rickandmortyapi.com/api/character/1',
  created: '2017-11-04T18:48:46.250Z',
};

export const mockCharactersResponse: CharactersSuccessResponse = {
  info: {
    count: 1,
    pages: 1,
    next: '',
    prev: '',
  },
  results: [mockCharacterDetail],
};

export const mockApiError: RequestErrorResponse = {
  error: 'There is nothing here',
};
