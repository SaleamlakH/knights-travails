import { knightMoves } from 'knights-travails';

describe('Knight moves', () => {
  test('Return shortest path', () => {
    // prettier-ignore
    expect(knightMoves([0, 0], [1, 2])).toEqual([[0, 0], [1, 2]]);
  });

  test('Return one of the shortest paths (1)', () => {
    // prettier-ignore
    let paths = [
      [
        [0, 0], [2, 1],[3, 3],
      ],
      [
        [0, 0], [1, 2], [3, 3],
      ],
    ];
    expect(paths).toContainEqual(knightMoves([0, 0], [3, 3]));
  });

  test('Return one of the shortest paths (2)', () => {
    // prettier-ignore
    let paths = [
      [
        [0, 0], [2, 1], [4, 2], [6, 3], [4, 4], [6, 5], [7, 7]
      ],
      [
        [0, 0], [2, 1], [4, 2], [6, 3], [7, 5], [5, 6], [7, 7]
      ],
    ];
    expect(paths).toContainEqual(knightMoves([0, 0], [7, 7]));
  });
});
