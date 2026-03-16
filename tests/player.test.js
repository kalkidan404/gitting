const Player = require("../src/player");
const Gameboard = require("../src/gameboard");

test("player attacks enemy board", () => {
  const player = Player();
  const enemy = Gameboard();

  enemy.placeShip(1, [[3,3]]);

  const result = player.attack(enemy, [3,3]);

  expect(result).toBe("hit");
});