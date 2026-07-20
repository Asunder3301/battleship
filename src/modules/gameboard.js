import { Ship } from "./ship.js";

export class Gameboard {
  constructor(coordinates) {
    //[ "A5 D5", "F5 F8", ... ]

    for (let i = 0; i < coordinates.length; i++) {
      const [start, end] = coordinates[i].split(" ");
      if (start[0] === end[0]) {
        const length = Math.abs(start.charCodeAt(1) - end.charCodeAt(1)) + 1;
        this[`ship-${i + 1}`] = [coordinates[i], new Ship(length)];
      } else if (start[1] === end[1]) {
        const length = Math.abs(start.charCodeAt(0) - end.charCodeAt(0)) + 1;
        this[`ship-${i + 1}`] = [coordinates[i], new Ship(length)];
      }
    }
  }
}
