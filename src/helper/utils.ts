import { CharacterStatus, type CharacterStatusType } from '@/types/api-types';

export const sleep = async (duration: number) => {
  await new Promise((resolve) => setTimeout(resolve, duration));
};

export const attachSearchParams = (
  searchParams: URLSearchParams,
  params: Record<string, unknown>,
) => {
  for (let [key, value] of Object.entries(params)) {
    // NOTE: Ignoring undefined value and at the same time turning number value to string
    value = value?.toString();
    if (!value) continue;

    searchParams.append(key, String(value));
  }
};
export const getAvgTemp = (max: number, min: number) => {
  return Math.round((max + min) / 2);
};

export const formatMonthYear = (
  input: string,
  options: { locale?: string; timeZone?: string } = {},
): string | null => {
  const date = new Date(input);

  return new Intl.DateTimeFormat(options.locale, {
    month: 'short',
    year: 'numeric',
    timeZone: options.timeZone,
  }).format(date);
};

export const getLiveStatus = (value: CharacterStatusType): 'error' | 'primary' | 'secondary' => {
  switch (value) {
    case CharacterStatus.Alive:
      return 'primary';
    case CharacterStatus.Dead:
      return 'error';
    case CharacterStatus.unknown:
      return 'secondary';
  }
};
