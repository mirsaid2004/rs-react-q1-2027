export const paths = {
  main: '/',
  characters: '/characters',
  characterDetail: ':id',
  getCharacterDetail(id: string) {
    return this.characters + `/${id}`;
  },
  about: '/about',
  notFound: '/*',
} as const;
