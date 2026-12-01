function sortedCounts(data: string[]) {
  const counts = new Map<number, number>();

  for (const num of data.map(Number)) {
    counts.set(num, (counts.get(num) || 0) + 1);
  }

  return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
}

export const part1 = (data: string[]): number => {
  return sortedCounts(data)
    .slice(0, 3)
    .reduce((acc, [num]) => acc * num, 1);
};

export const part2 = (data: string[]): number => {
  return sortedCounts(data)
    .slice(-3)
    .reduce((acc, [num]) => acc * num, 1);
};
