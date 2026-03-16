const Ship = require("./ship");

function Gameboard() {
  const ships = [];
  const missedAttacks = [];

  function placeShip(length, coordinates) {
    const ship = Ship(length);
    ships.push({ ship, coordinates });
  }

  function receiveAttack(coord) {
    for (let obj of ships) {
      if (obj.coordinates.some(c => c[0] === coord[0] && c[1] === coord[1])) {
        obj.ship.hit();
        return "hit";
      }
    }

    missedAttacks.push(coord);
    return "miss";
  }

  function allShipsSunk() {
    return ships.every(obj => obj.ship.isSunk());
  }

  return { placeShip, receiveAttack, allShipsSunk, ships, missedAttacks };
}

module.exports = Gameboard;