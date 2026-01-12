export const getSecondsUntilReset = (resetEpoch: string) => {
  const resetTimeMs = Number(resetEpoch) * 1000;
  const now = Date.now();

  const diffInSeconds = Math.max(
    Math.ceil((resetTimeMs - now) / 1000),
    0
  );

  return diffInSeconds;
};
