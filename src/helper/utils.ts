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
