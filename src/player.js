const Gameboard = require("./gameboard");

function Player(type = "human") {
  const gameboard = Gameboard();

  function attack(enemyBoard, coord) {
    return enemyBoard.receiveAttack(coord);
  }

  function randomAttack(enemyBoard) {
    let x = Math.floor(Math.random() * 10);
    let y = Math.floor(Math.random() * 10);

    return enemyBoard.receiveAttack([x, y]);
  }

  return { type, gameboard, attack, randomAttack };
}

module.exports = Player;