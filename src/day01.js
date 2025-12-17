// Day 1 
// Read numbers from a file and find entries that sum to 2020
// Docs: fs.readFileSync (Node), Array.map & Set (MDN)

const fs = require("fs");

// Read input file and turn each line into a number
const input = fs.readFileSync("inputs/day01.txt", "utf-8")
  .trim()
  .split("\n")
  .map(Number);

// PART 1
// Keep track of numbers we've already seen so we can
// quickly check if the matching value exists
const seen = new Set();

for (let i = 0; i < input.length; i++) {
  const a = input[i];
  const b = 2020 - a;

  if (seen.has(b)) {
    console.log("Part 1:", a * b);
    break;
  }

  seen.add(a);
}

// PART 2
// Fix one number and reuse the two sum idea for the rest
for (let i = 0; i < input.length; i++) {
  const target = 2020 - input[i];
  const seenAgain = new Set();

  for (let j = i + 1; j < input.length; j++) {
    const needed = target - input[j];

    if (seenAgain.has(needed)) {
      console.log("Part 2:", input[i] * input[j] * needed);
      break;
    }

    seenAgain.add(input[j]);
  }
}
