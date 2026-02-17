// prettier-ignore
const DIRECTIONS = [
  [2, 1], [2, -1], [-2, 1], [-2, -1],
  [1, 2], [1, -2], [-1, 2], [-1, -2],
];

export const knightMoves = (start, end) => {
  const visited = new Set();
  const parent = new Map();
  const queue = [start];
  let i = 0;

  visited.add(key(start));
  while (queue.length) {
    let currentPos = queue[i];

    if (currentPos[0] === end[0] && currentPos[1] === end[1]) {
      return buildPath(currentPos, parent);
    }

    // explore valid moves
    DIRECTIONS.forEach(([x, y]) => {
      let next = [currentPos[0] + x, currentPos[1] + y];
      let nextKey = key(next);

      if (isValid(next) && !visited.has(nextKey)) {
        queue.push(next);
        visited.add(nextKey);
        parent.set(nextKey, currentPos);
      }
    });

    i++;
  }

  return;
};

const buildPath = (end, parent) => {
  const path = [];

  let currentPos = end;
  while (currentPos) {
    path.push(currentPos);
    currentPos = parent.get(key(currentPos));
  }

  return path.reverse();
};

const isValid = ([x, y]) => {
  return x >= 0 && x <= 7 && y >= 0 && y <= 7;
};

const key = ([x, y]) => `${x},${y}`;
