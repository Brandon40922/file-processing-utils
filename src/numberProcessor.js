const fs = require("fs");
const path = require("path");

// Convert file text into an array of numbers
function parseNumbers(text) {
  return text
    .split(/\r?\n/)
    .map(line => line.trim())
    .filter(Boolean)
    .map(Number)
    .filter(n => !Number.isNaN(n));
}

function sumNumbers(nums) {
  return nums.reduce((sum, n) => sum + n, 0);
}

function findHighest(nums) {
  if (nums.length === 0) return null;
  return Math.max(...nums);
}

function findLowest(nums) {
  if (nums.length === 0) return null;
  return Math.min(...nums);
}

function averageNumbers(nums) {
  if (nums.length === 0) return null;
  return sumNumbers(nums) / nums.length;
}

// ---- quick verification (Step 8) ----
if (require.main === module) {
  const numsPath = path.join(__dirname, "..", "data", "sample-numbers.txt");
  const text = fs.readFileSync(numsPath, "utf8");
  const nums = parseNumbers(text);

  console.log("numbers:", nums);
  console.log("sum:", sumNumbers(nums));
  console.log("highest:", findHighest(nums));
  console.log("lowest:", findLowest(nums));
  console.log("average:", averageNumbers(nums));
}

module.exports = {
  parseNumbers,
  sumNumbers,
  findHighest,
  findLowest,
  averageNumbers,
};
