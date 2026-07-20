import { Gameboard } from "../src/modules/gameboard.js";
import { Ship } from "../src/modules/ship.js";

//Mock the ship class
jest.mock("../src/modules/ship.js", () => {
  return {
    Ship: jest.fn().mockImplementation((length, damage) => {
      // Return object tracking passed length
      return { length, damage };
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
      "E5 E5", //Single Cell: length 1
    ];

    const gameboard = new Gameboard(coordinates);

    //Verify number of ships created
    expect(Ship).toHaveBeenCalledTimes(3);

    //Verify ship constructor arguments
    expect(Ship).toHaveBeenNthCalledWith(1, 4);
    expect(Ship).toHaveBeenNthCalledWith(2, 3);
    expect(Ship).toHaveBeenNthCalledWith(3, 1);

    //Verify gameboard object structure
    expect(gameboard).toEqual(
      expect.objectContaining({
        "ship-1": [
          ["A1", "A2", "A3", "A4"], 
          expect.objectContaining({ length: 4 })
        ],
        "ship-2": [
          ["B2", "C2", "D2"], 
          expect.objectContaining({ length: 3 })
        ],
        "ship-3": [
          ["E5", "E5"],
          expect.objectContaining({ length: 1 })
        ],
      })
    );

    //Verify more than x ships do not exist
    expect(gameboard["ship-4"]).toBeUndefined();
  });
});