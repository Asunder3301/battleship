import { Ship } from "./ship.js";

export class Gameboard {
  constructor() {
    this.ships = [];
    this.missedShots = new Set();
    this.successfulHits = new Set();
  }

  getVerticalCoords(start, end) {
    const letter = start[0];

    const num1 = parseInt(start.slice(1), 10);
    const num2 = parseInt(end.slice(1), 10);

    const min = Math.min(num1, num2);
    const max = Math.max(num1, num2);
    const result = [];

    for (let i = min + 1; i < max; i++) {
      result.push(`${letter}${i}`);
    }

    return num1 > num2 ? result.reverse() : result;
  }
  getHorizontalCoords(start, end) {
    const num = start.slice(1);
    const code1 = start.charCodeAt(0);
    const code2 = end.charCodeAt(0);

    const min = Math.min(code1, code2);
    const max = Math.max(code1, code2);
    const result = [];

    for (let i = min + 1; i < max; i++) {
      const letter = String.fromCharCode(i);
      result.push(`${letter}${num}`);
    }

    return code1 > code2 ? result.reverse() : result;
  }

  receiveAttack(coordinate) {
    for (const shipObj of this.ships) {
      const hit = shipObj.coords.indexOf(coordinate);
      if (hit !== -1) {
        shipObj.ship.hit();
        return true;
      }
    }

    this.missedShots.add(coordinate);
    return false;
  }

  allShipsSunk() {
    return this.ships.every((shipObj) => shipObj.ship.isSunk());
  }
}
