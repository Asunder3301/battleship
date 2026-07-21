import { Gameboard } from "../src/modules/gameboard.js";
import { Ship } from "../src/modules/ship.js";

//Mock the ship class
jest.mock("../src/modules/ship.js", () => {
  return {
    Ship: jest.fn().mockImplementation((length) => {
      // Return object tracking passed length
      return {
        length,
        damage: 0,
        hit: jest.fn().mockImplementation(function () {
          this.damage += 1;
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
    const coordinates = [
      "A1 A4", //Vertical: length 4
      "B2 D2", //Horizontal: length 3
    ];

    const gameboard = new Gameboard(coordinates);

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
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const ships = [
    "A1 A4", //Vertical: length 4
    "B2 D2", //Horizontal: length 3
  ];

  test("successful attacks on differently orientated and sized ships", () => {
    const gameboard = new Gameboard(ships);
    const shots = ["A1", "C2"];

    //Verify successful attacks
    shots.forEach((shot) => {
      expect(gameboard.receiveAttack(shot)).toBeTruthy();
    });

    //Verify ship state change
    expect(gameboard.ships[0].ship.damage).toBe(1);
    expect(gameboard.ships[1].ship.damage).toBe(1);

    //Verify successful shots are not tracked
    expect(gameboard.missedShots.has("A1")).toBeFalsy();
  });

  test("unsuccessful attacks on differently orientated and sized ships", () => {
    const gameboard = new Gameboard(ships);
    const shots = ["F1", "H10"];

    //Verify unsuccessful attacks
    shots.forEach((shot) => {
      expect(gameboard.receiveAttack(shot)).toBeFalsy();
    });

    //Verify ship state did not change
    expect(gameboard.ships[0].ship.damage).toBe(0);
    expect(gameboard.ships[1].ship.damage).toBe(0);

    //Check the total amount of missed shots
    expect(gameboard.missedShots.size).toBe(2);

    //Verify unsuccessful shots are tracked
    expect(gameboard.missedShots.has("F1")).toBeTruthy();
  });
});

describe("All Ships Sunk Condition", () => {
  let gameboard;

  beforeEach(() => {
    //Setup a board
    const coordinates = ["A1 A2", "C2 C5"];
    gameboard = new Gameboard(coordinates);
  });

  test("no ships have been hit", () => {
    expect(gameboard.allShipsSunk()).toBeFalsy();
  });

  test("returns false when only some ships are sunk", () => {
    //Sink 2-cell ship
    gameboard.receiveAttack("A1");
    gameboard.receiveAttack("A2");

    //Damaging but not sinking 4-cell ship
    gameboard.receiveAttack("C3");

    expect(gameboard.allShipsSunk()).toBeFalsy();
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

    expect(gameboard.allShipsSunk()).toBeTruthy();
  });
});
