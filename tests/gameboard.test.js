import { Gameboard } from "../src/modules/gameboard.js";
import { Ship } from "../src/modules/ship.js";

//Mock the Ship class
jest.mock("../src/modules/ship.js", () => {
  return {
    Ship: jest.fn().mockImplementation((length) => {
      return {
        length,
        damage: 0,
        hit: jest.fn().mockImplementation(function () {
          this.damage += 1;
        }),
        isSunk: jest.fn().mockImplementation(function () {
          return this.damage >= this.length;
        }),
      };
    }),
  };
});

describe("Gameboard Initialization with Multiple Ships", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("initializes with correct number of ships, coordinates, and correct lengths", () => {
    const gameboard = new Gameboard();
    
    gameboard.placeShip("A1", "A4"); // Horizontal: length 4
    gameboard.placeShip("B2", "D2"); // Vertical: length 3

    //Verify number of ships created
    expect(Ship).toHaveBeenCalledTimes(2);

    //Verify ship constructor arguments
    expect(Ship).toHaveBeenNthCalledWith(1, 4);
    expect(Ship).toHaveBeenNthCalledWith(2, 3);

    //Verify gameboard object structure
    expect(gameboard.ships).toEqual([
      {
        coords: ["A1", "A2", "A3", "A4"],
        ship: expect.objectContaining({ length: 4 }),
      },
      {
        coords: ["B2", "C2", "D2"],
        ship: expect.objectContaining({ length: 3 }),
      },
    ]);
  });
});

describe("Determine Whether a Ship Has Been Hit", () => {
  let gameboard;

  beforeEach(() => {
    jest.clearAllMocks();
    gameboard = new Gameboard();
    gameboard.placeShip("A1", "A4");
    gameboard.placeShip("B2", "D2");
  });

  test("successful attacks on differently orientated and sized ships", () => {
    // Verify hit response
    expect(gameboard.receiveAttack("A1")).toBe("Hit");
    expect(gameboard.receiveAttack("C2")).toBe("Hit");

    //Verify ship state changes
    expect(gameboard.ships[0].ship.damage).toBe(1);
    expect(gameboard.ships[1].ship.damage).toBe(1);

    //Verify hit shots are not added to missed shots
    expect(gameboard.missedShots.has("A1")).toBe(false);
    expect(gameboard.successfulHits.has("A1")).toBe(true);
  });

  test("unsuccessful attacks on differently orientated and sized ships", () => {
    // Verify miss response
    expect(gameboard.receiveAttack("F1")).toBe("Miss");
    expect(gameboard.receiveAttack("H10")).toBe("Miss");

    //Verify ship state did not change
    expect(gameboard.ships[0].ship.damage).toBe(0);
    expect(gameboard.ships[1].ship.damage).toBe(0);

    //Check amount of missed shots
    expect(gameboard.missedShots.size).toBe(2);
    expect(gameboard.missedShots.has("F1")).toBe(true);
  });
});

describe("All Ships Sunk Condition", () => {
  let gameboard;

  beforeEach(() => {
    gameboard = new Gameboard();
    gameboard.placeShip("A1", "A2");
    gameboard.placeShip("C2", "C5");
  });

  test("no ships have been hit", () => {
    expect(gameboard.allShipsSunk()).toBe(false);
  });

  test("returns false when only some ships are sunk", () => {
    //Sink 2-cell ship
    gameboard.receiveAttack("A1");
    gameboard.receiveAttack("A2");

    //Damaging but not sinking 4-cell ship
    gameboard.receiveAttack("C3");

    expect(gameboard.allShipsSunk()).toBe(false);
  });

  test("returns true when every ship is sunk", () => {
    //Sink 2-cell ship
    gameboard.receiveAttack("A1");
    gameboard.receiveAttack("A2");

    //Sink 4-cell ship
    gameboard.receiveAttack("C2");
    gameboard.receiveAttack("C3");
    gameboard.receiveAttack("C4");
    gameboard.receiveAttack("C5");

    expect(gameboard.allShipsSunk()).toBe(true);
  });
});
