
const {
    parseNumbers,
    sumNumbers,
    findHighest,
    findLowest,
    averageNumbers,
  } = require("../src/numberProcessor");
  
  describe("numberProcessor", () => {
    test("parseNumbers turns lines into numbers", () => {
      expect(parseNumbers("1\n2\n3")).toEqual([1, 2, 3]);
    });
  
    test("parseNumbers ignores blank lines and non-numbers", () => {
      expect(parseNumbers("1\n\nx\n2")).toEqual([1, 2]);
    });
  
    test("sumNumbers sums correctly", () => {
      expect(sumNumbers([1, 2, 3])).toBe(6);
    });
  
    test("findHighest returns max", () => {
      expect(findHighest([5, 1, 9, 3])).toBe(9);
    });
  
    test("findLowest returns min", () => {
      expect(findLowest([5, 1, 9, 3])).toBe(1);
    });
  
    test("averageNumbers returns average", () => {
      expect(averageNumbers([2, 4, 6])).toBe(4);
    });
  
    test("empty array edge cases return null", () => {
      expect(findHighest([])).toBeNull();
      expect(findLowest([])).toBeNull();
      expect(averageNumbers([])).toBeNull();
    });
  });
  