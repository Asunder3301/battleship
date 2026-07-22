import { Ship } from "./ship.js";

export class Gameboard {
  constructor() {
    this.ships = [];
    this.missedShots = new Set();
    this.successfulHits = new Set();
  }

  placeShip(start, end) {
    const coords = this.generateCoordinates(start, end);
    if (!coords) {
      return false;
    }

    //Check for overlaps
    for (const shipObj of this.ships) {
      if (coords.some((n) => shipObj.coords.includes(n))) {
        return false;
      }
    }

    const ship = new Ship(coords.length);
    this.ships.push({ coords, ship });
    return true;
  }

  generateCoordinates(start, end) {
    //Get rows and columns
    const r1 = start.charCodeAt(0) - 65;
    const c1 = parseInt(start.slice(1), 10) - 1;
    const r2 = end.charCodeAt(0) - 65;
    const c2 = parseInt(end.slice(1), 10) - 1;

    //Check for out of bounds
    if ([r1, c1, r2, c2].some((n) => n < 0 || n > 9)) {
      return null;
    }

    const coords = [];
    //Horizontal placements
    if (r1 === r2) {
      const min = Math.min(c1, c2);
      const max = Math.max(c1, c2);

      for (let i = min; i <= max; i++) {
        coords.push(`${String.fromCharCode(65 + r1)}${i + 1}`);
      }
    } else if (c1 === c2) {
      //Vertical placements
      const min = Math.min(r1, r2);
      const max = Math.max(r1, r2);

      for (let i = min; i <= max; i++) {
        coords.push(`${String.fromCharCode(65 + i + r1)}${c1}`);
      }
    } else {
      return null;
    }

    return coords;
  }

  receiveAttack(coordinate) {
    if (
      this.missedShots.has(coordinate) ||
      this.successfulHits.has(coordinate)
    ) {
      return "Invalid";
    }

    for (const shipObj of this.ships) {
      if (shipObj.coords.includes(coordinate)) {
        shipObj.ship.hit();
        this.successfulHits.add(coordinate);
        return "Hit";
      }
    }

    this.missedShots.add(coordinate);
    return false;
  }

  allShipsSunk() {
    if (this.ships.length === 0) {
      return false;
    }

    return this.ships.every((shipObj) => shipObj.ship.isSunk());
  }

  placeRandomFleet() {
    this.ships = [];
    const fleetSizes = [2, 3, 3, 4, 5];

    fleetSizes.forEach((length) => {
      let placed = false;
      while (!placed) {
        const isHorizontal = Math.random() < 0.5;
        const rowCode = Math.floor(Math.random() * 10) + 65;
        const colNum = Math.floor(Math.random() * 10) + 1;
        const start = `${String.fromCharCode(rowCode)}${colNum}`;

        let end;
        if (isHorizontal) {
          end = `${String.fromCharCode(rowCode)}${colNum + length - 1}`;
        } else {
          end = `${String.fromCharCode(rowCode + length - 1)}${colNum}`;
        }

        placed = this.placeShip(start, end);
      }
    });
  }
}
