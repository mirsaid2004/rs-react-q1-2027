export const CharacterStatus = {
  Alive: 'Alive',
  Dead: 'Dead',
  unknown: 'unknown',
} as const;

export const ErrorEnum = {
  HTTP_ERROR: 'HTTP_ERROR',
  NETWORK_ERROR: 'NETWORK_ERROR',
  ABORT_ERROR: 'ABORT_ERROR',
  TIMEOUT_ERROR: 'TIMEOUT_ERROR',
  UNKNOWN_ERROR: 'UNKNOWN_ERROR',
  NOT_FOUND: 'NOT_FOUND',
} as const;

export type CharacterStatusType = keyof typeof CharacterStatus;
export type ErrorEnumType = keyof typeof ErrorEnum;

export type CharactersParams = {
  name: string;
  page: number;
};
export type CharacterDetailSuccessResponse = {
  id: number;
  name: string;
  status: CharacterStatusType;
  species: string;
  type: string;
  gender: string;
  origin: {
    name: string;
    url: string;
  };
  location: {
    name: string;
    url: string;
  };
  image: string;
  episode: string[];
  url: string;
  created: string;
};
export type CharactersSuccessResponse = {
  info: {
    count: number;
    pages: number;
    next: string;
    prev: string;
  };
  results: CharacterDetailSuccessResponse[];
};

export type RequestErrorResponse = {
  error: string;
};

export type ErrorResponse = {
  error: boolean;
  type: ErrorEnumType;
  message: string;
};

export type CharactersResponse = CharactersSuccessResponse | ErrorResponse;
export type CharacterDetailResponse = CharacterDetailSuccessResponse | ErrorResponse;
