const Ship = require("../src/ship");

test("ship registers hits", () => {
  const ship = Ship(3);

  ship.hit();
  ship.hit();

  expect(ship.isSunk()).toBe(false);
});

test("ship sinks after enough hits", () => {
  const ship = Ship(2);

  ship.hit();
  ship.hit();

  expect(ship.isSunk()).toBe(true);
});