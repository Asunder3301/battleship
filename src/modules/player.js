import { Gameboard } from "./gameboard.js";

export class Player {
  constructor(type = "real") {
    this.type = type;
    this.board = new Gameboard();
    this.possibleMoves = [];
  }
}
