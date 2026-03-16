const Gameboard = require("../src/gameboard");

test("places ship on board", () => {
  const board = Gameboard();

  board.placeShip(2, [[0,0],[0,1]]);

  expect(board.ships.length).toBe(1);
});

test("records missed attacks", () => {
  const board = Gameboard();

  board.receiveAttack([5,5]);

  expect(board.missedAttacks.length).toBe(1);
});

test("hits ship when attacked", () => {
  const board = Gameboard();

  board.placeShip(1, [[2,2]]);
  const result = board.receiveAttack([2,2]);

  expect(result).toBe("hit");
});