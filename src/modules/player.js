import { Gameboard } from "./gameboard.js";

export class Player {
  constructor(type = "real") {
    this.type = type;
    this.board = new Gameboard();
    this.possibleMoves = [];

    //Get every space on the board
    if (type === "computer") {
      for (let r = 0; r < 10; r++) {
        for (let c = 1; c <= 10; c++) {
          this.possibleMoves.push(`${String.fromCharCode(65 + r)}${c}`);
        }
      }
    }
  }

  generateComputerMove() {
    if (this.possibleMoves.length === 0) {
      return null;
    }

    //Return a random space in possible moves
    const index = Math.floor(Math.random() * this.possibleMoves.length);
    return this.possibleMoves.splice(index, 1)[0];
  }
}
