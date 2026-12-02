export const part1 = (data: string): number => {
  let distance = 0;

  for (const action of data) {
    const pos = distance % 6;
    const temp = "roygbv".indexOf(action) + 6 - pos;

    if (temp === 6) {
      distance += 6;
    } else {
      distance += temp % 6;
    }
  }

  return distance;
};

export const part2 = (data: string): number => {
  // this will cause the longest traversal distance when sorted in this order
  const waypointsOrder = "rvbgyo";

  const orderedActions = data
    .split("")
    .sort((a, b) => waypointsOrder.indexOf(a) - waypointsOrder.indexOf(b));

  return part1(orderedActions.join(""));
};
