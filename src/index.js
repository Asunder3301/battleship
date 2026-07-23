import "./styles.css";
import "./modern-normalize.css";
import { App } from "./modules/app.js";

const game = new App();

const statusElement = document.getElementById("status");
const homeBoard = document.getElementById("home-board");
const attackBoard = document.getElementById("attack-board");
const startButton = document.getElementById("start-btn");

startButton.addEventListener("click", () => {
  game.startGame(statusElement, homeBoard, attackBoard);
});

attackBoard.addEventListener("click", (event) => {
  const cell = event.target;

  const coord = cell.dataset.coord;
  if (!coord) return;

  game.handlePlayerTurn(coord);
});
