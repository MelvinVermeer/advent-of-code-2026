import { part1, part2 } from "./01-dusty-shed";
import { readFileSync } from "fs";

const data = readFileSync("src/data/01", "utf8").split("\n");
const sample = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`.split("\n");

describe("01 - Dusty Shed", () => {
  describe("Part 1", () => {
    it("Sample", () => {
      expect(part1(sample)).toEqual(186276);
    });

    it("Answer", () => {
      expect(part1(data)).toEqual(236505828);
    });
  });

  describe("Part 2", () => {
    it("Sample", () => {
      expect(part2(sample)).toEqual(193050);
    });

    it("Answer", () => {
      expect(part2(data)).toEqual(275757876);
    });
  });
});
