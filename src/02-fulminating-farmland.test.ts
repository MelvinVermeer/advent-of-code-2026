import { part1, part2 } from "./02-fulminating-farmland";
import { readFileSync } from "fs";

const data = readFileSync("src/data/02", "utf8").split("\n");

describe("02 - Fulminating Farmland", () => {
  describe("Part 1", () => {
    it.each([
      ["obbvb", 16],
      ["roygbv", 11],
      ["vbgyor", 30],
      ["vvvvvv", 35],
    ])("Sample %s -> %i", (program, expected) => {
      expect(part1(program)).toEqual(expected);
    });

    it("Answer", () => {
      expect(part1(data[0])).toEqual(3582);
    });
  });

  describe("Part 2", () => {
    it.each([
      ["rybryb", 32],
      ["vrvbvg", 33],
      ["groovyyoyo", 55],
      ["roygbvroygbvroygbv", 103],
    ])("Sample %s -> %i", (program, expected) => {
      expect(part2(program)).toEqual(expected);
    });

    it("Answer", () => {
      expect(part2(data[0])).toEqual(5695);
    });
  });
});
