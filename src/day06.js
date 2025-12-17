// Day 6 
// This one’s about groups answering questions with yes/no
// Docs: fs.readFileSync (Node), split(), Set (MDN)

const fs = require("fs");

// Read the input and split it into groups (blank line = new group)
const raw = fs.readFileSync("inputs/day06.txt", "utf-8").trim();
const groups = raw.split(/\r?\n\r?\n/);

let sumPart1 = 0;
let sumPart2 = 0;

for (const group of groups) {
  // Each group has a few people, one answer per line
  const people = group.split(/\r?\n/);

  // PART 1
  // Count questions where *anyone* in the group said yes
  const yesSet = new Set();
  for (const person of people) {
    for (const letter of person) {
      yesSet.add(letter);
    }
  }
  sumPart1 += yesSet.size;

  // PART 2
  // Count questions where *everyone* in the group said yes
  const counts = {};

  for (const person of people) {
    for (const letter of person) {
      counts[letter] = (counts[letter] || 0) + 1;
    }
  }

  let everyoneYes = 0;
  for (const letter in counts) {
    if (counts[letter] === people.length) {
      everyoneYes++;
    }
  }

  sumPart2 += everyoneYes;
}

console.log("Part 1:", sumPart1);
console.log("Part 2:", sumPart2);
