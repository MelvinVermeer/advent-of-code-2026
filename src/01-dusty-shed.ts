export const part1 = (data: string[]): any => {
  const numbers = data.map(Number);
  const counts = new Map<number, number>();

  for (const num of numbers) {
    counts.set(num, (counts.get(num) || 0) + 1);
  }

  const sortedCounts = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);

  return sortedCounts.slice(0, 3).reduce((acc, [num]) => acc * num, 1);
};

export const part2 = (data: any): any => {
  const numbers = data.map(Number);
  const counts = new Map<number, number>();

  for (const num of numbers) {
    counts.set(num, (counts.get(num) || 0) + 1);
  }

  const sortedCounts = Array.from(counts.entries()).sort((a, b) => a[1] - b[1]);

  console.log(sortedCounts.slice(0, 3));
  return sortedCounts.slice(0, 3).reduce((acc, [num]) => acc * num, 1);
};
