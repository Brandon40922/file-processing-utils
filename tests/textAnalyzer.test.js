const {
    countWords,
    findLongestWord,
    countLines,
  } = require("../src/textAnalyzer");
  
  describe("textAnalyzer", () => {
    test("countWords counts normal words", () => {
      expect(countWords("hello world")).toBe(2);
    });
  
    test("countWords handles extra spaces/newlines", () => {
      expect(countWords("  hello   world \n test ")).toBe(3);
    });
  
    test("countWords returns 0 for empty/whitespace", () => {
      expect(countWords("")).toBe(0);
      expect(countWords("   ")).toBe(0);
    });
  
    test("findLongestWord finds the longest word", () => {
      expect(findLongestWord("I love programming")).toBe("programming");
    });
  
    test("findLongestWord handles punctuation", () => {
      expect(findLongestWord("Hello, world!! This is great.")).toBe("hello");
    });
  
    test("findLongestWord returns empty string when no words", () => {
      expect(findLongestWord("   ")).toBe("");
      expect(findLongestWord("!!!")).toBe("");
    });
  
    test("countLines counts lines correctly", () => {
      expect(countLines("a\nb\nc")).toBe(3);
    });
  
    test("countLines handles windows newlines", () => {
      expect(countLines("a\r\nb\r\nc")).toBe(3);
    });
  
    test("countLines returns 0 for empty string", () => {
      expect(countLines("")).toBe(0);
    });
  });
  