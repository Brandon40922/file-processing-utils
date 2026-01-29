const fs = require("fs");
const path = require("path");

// Counts words in a string
function countWords(text) {
  // split on any whitespace, remove empties
  const words = text.trim().split(/\s+/).filter(Boolean);
  return text.trim() === "" ? 0 : words.length;
}

// Finds the longest word in a string
function findLongestWord(text) {
  // remove punctuation-ish, keep letters/numbers/apostrophes
  const words = text
    .toLowerCase()
    .match(/[a-z0-9']+/g);

  if (!words) return "";

  let longest = "";
  for (const w of words) {
    if (w.length > longest.length) longest = w;
  }
  return longest;
}

// Counts lines in a string
function countLines(text) {
  if (text === "") return 0;
  // split by newline; works for last line even without \n
  return text.split(/\r?\n/).length;
}

// ---- quick verification (Step 6) ----
if (require.main === module) {
  const quotesPath = path.join(__dirname, "..", "data", "quotes.txt");
  const sampleTextPath = path.join(__dirname, "..", "data", "sample-text.txt");

  const quotes = fs.readFileSync(quotesPath, "utf8");
  const sampleText = fs.readFileSync(sampleTextPath, "utf8");

  console.log("quotes.txt words:", countWords(quotes));
  console.log("quotes.txt longest:", findLongestWord(quotes));
  console.log("quotes.txt lines:", countLines(quotes));

  console.log("sample-text.txt words:", countWords(sampleText));
  console.log("sample-text.txt longest:", findLongestWord(sampleText));
  console.log("sample-text.txt lines:", countLines(sampleText));
}

module.exports = {
  countWords,
  findLongestWord,
  countLines,
};
