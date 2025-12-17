// Day 3 
// Basically just moving through a map and counting trees
// Docs used: fs.readFileSync (Node), split() and % (MDN)

const fs = require("fs");

// Read the input map into an array of rows
// Using \r?\n so it doesn't break on windows
const rows = fs.readFileSync("inputs/day03.txt", "utf-8")
  .trim()
  .split(/\r?\n/);

const width = rows[0].length;

// Given a slope (dx, dy), walk the map and count trees
function countTrees(dx, dy) {
  let x = 0;
  let trees = 0;

  // Start after the first move so we don’t count the top left square
  for (let y = dy; y < rows.length; y += dy) {
    x += dx;

    // The pattern repeats to the right, so wrap using %
    if (rows[y][x % width] === "#") {
      trees++;
    }
  }

  return trees;
}

// PART 1
// Right 3, down 1 
console.log("Part 1:", countTrees(3, 1));

// PART 2
// Try all the required slopes and multiply the results
const slopes = [
  [1, 1],
  [3, 1],
  [5, 1],
  [7, 1],
  [1, 2],
];

let product = 1;
for (const [dx, dy] of slopes) {
  product *= countTrees(dx, dy);
}

console.log("Part 2:", product);
