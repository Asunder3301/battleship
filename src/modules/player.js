import { Gameboard } from "./gameboard.js";

export class Player {
  constructor(coordinates) {
    this.board = new Gameboard(coordinates);
  }
}
