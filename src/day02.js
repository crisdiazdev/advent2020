// Day 2 
// Validate passwords based on two different rule sets
// Docs: fs.readFileSync (Node), String.split & Array.map (MDN)

const fs = require("fs");

// Read input file 
const lines = fs.readFileSync("inputs/day02.txt", "utf-8")
  .trim()
  .split("\n");

let validPart1 = 0;
let validPart2 = 0;

for (const line of lines) {
  // Ex: "1-3 a: abcde"
  const [range, letterPart, password] = line.split(" ");
  const [min, max] = range.split("-").map(Number);
  const letter = letterPart[0];

  // PART 1
  // Count how many times the letter appears in the password
  let count = 0;
  for (const char of password) {
    if (char === letter) count++;
  }

  if (count >= min && count <= max) {
    validPart1++;
  }

  // PART 2
  // The letter has to appear in exactly one of the given positions
  const pos1Match = password[min - 1] === letter;
  const pos2Match = password[max - 1] === letter;

  if (pos1Match !== pos2Match) {
    validPart2++;
  }
}

console.log("Part 1:", validPart1);
console.log("Part 2:", validPart2);
