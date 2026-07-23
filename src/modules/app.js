import { Player } from "./player.js";

export class App {
  constructor() {
    this.player = null;
    this.computer = null;
    this.gameActive = null;
    this.homeElement = null;
    this.attackElement = null;
    this.statusElement = null;
  }

  startGame(statusElement, homeElement, attackElement) {
    this.player = new Player("real");
    this.computer = new Player("computer");

    this.statusElement = statusElement;
    this.homeElement = homeElement;
    this.attackElement = attackElement;

    //Set up random fleet layout
    this.player.board.placeRandomFleet();
    this.computer.board.placeRandomFleet();

    this.renderGrid(homeElement, this.player.board, false);
    this.renderGrid(attackElement, this.computer.board, true);

    this.gameStatus = true;
    statusElement.textContent = "Click `Start Game` when you are ready!";

    this.attackListeners();
  }

  renderGrid(element, board, isHidden) {
    element.textContent = "";

    //Top left empty corner cell
    const corner = document.createElement("div");
    corner.classList.add("cell");
    corner.classList.add("label");
    element.appendChild(corner);

    //Column headers (A-J)
    for (let c = 0; c < 10; c++) {
      const header = document.createElement("div");
      header.classList.add("cell");
      header.classList.add("label");
      header.textContent = String.fromCharCode(65 + c);
      element.appendChild(header);
    }

    //Row headers (1-10)
    for (let r = 1; r <= 10; r++) {
      const header = document.createElement("div");
      header.classList.add("cell");
      header.classList.add("label");
      header.textContent = r;
      element.appendChild(header);

      //Grid cells
      for (let c = 0; c < 10; c++) {
        const coord = `${String.fromCharCode(65 + c)}${r}`;
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.dataset.coord = coord;

        //Update cells to reflect game status
        const hasShip = board.ships.some((shipObj) =>
          shipObj.coords.includes(coord)
        );
        if (hasShip && !isHidden) {
          cell.classList.add("ship");
        }

        if (board.successfulHits.has(coord)) {
          cell.classList.add("hit");
        } else if (board.missedShots.has(coord)) {
          cell.classList.add("miss");
        }

        if (isHidden) {
          cell.classList.add("play-cell");
        }

        element.appendChild(cell);
      }
    }
  }

  attackListeners() {
    this.attackElement.addEventListener("click", (event) => {
      const cell = event.target;
      if (!cell.classList.contains("play-cell") || !this.gameActive) return;

      const coord = cell.dataset.coord;
      this.handlePlayerTurn(coord);
    });
  }

  handlePlayerTurn(coord) {
    if (!this.gameStatus) return;

    const result = this.computer.board.receiveAttack(coord);
    if (result === "Invalid") return;

    this.renderGrid(this.attackElement, this.computer.board, true);

    if (this.computer.board.allShipsSunk()) {
      this.statusElement.textContent = "You Win!";
      this.gameActive = false;
      return;
    }

    this.statusElement.textContent = "Enemy turn";
    this.gameActive = false;
    //Wait for computer to respond
    setTimeout(() => this.handleComputerTurn(), 600);
  }

  handleComputerTurn() {
    const target = this.computer.generateComputerMove();
    if (!target) return;

    this.player.board.receiveAttack(target);
    this.renderGrid(this.homeElement, this.player.board, false);

    if (this.player.board.allShipsSunk()) {
      this.statusElement.textContent = "You Lose";
      this.gameActive = false;
      return;
    }

    this.statusElement.textContent =
      "Your turn. Sleect a grid coordinate to attack";
    this.gameActive = true;

    this.attackListeners();
  }
}
