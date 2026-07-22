import { Player } from "./player.js";

export class App {
  startGame(player, computer, gameStatus, statusElement, home, attack) {
    player = new Player("real");
    computer = new Player("computer");

    //Set up random fleet layout
    player.board.placeRandomFleet();
    computer.board.placeRandomFleet();

    this.renderGrid(home, player.board, false);
    this.renderGrid(attack, computer.board, true);

    gameStatus = false;
    statusElement.textContent = "Click `Start Game` when you are ready!";
  }
}
