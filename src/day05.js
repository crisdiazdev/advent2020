// Day 5 
// Turning boarding pass strings into seat IDs and finding the missing one
// Docs: fs.readFileSync (Node), replace(), parseInt(), sort() (MDN)

const fs = require("fs");

// Read all boarding passes into an array
const lines = fs.readFileSync("inputs/day05.txt", "utf-8")
  .trim()
  .split(/\r?\n/);

// Convert a boarding pass string into a seat ID
// F/L -> 0, B/R -> 1, then treat it like binary
function seatIdFromPass(pass) {
  const binary = pass
    .replace(/F/g, "0")
    .replace(/B/g, "1")
    .replace(/L/g, "0")
    .replace(/R/g, "1");

  const row = parseInt(binary.slice(0, 7), 2);
  const col = parseInt(binary.slice(7), 2);

  return row * 8 + col;
}

// Get seat IDs for all boarding passes
const seatIds = lines.map(seatIdFromPass);

// PART 1
// Just find the highest seat ID
let maxId = -Infinity;
for (const id of seatIds) {
  if (id > maxId) maxId = id;
}

console.log("Part 1:", maxId);

// PART 2
// Sort the IDs and look for the missing one in the sequence
seatIds.sort((a, b) => a - b);

let mySeat = null;
for (let i = 1; i < seatIds.length; i++) {
  if (seatIds[i] !== seatIds[i - 1] + 1) {
    mySeat = seatIds[i - 1] + 1;
    break;
  }
}

console.log("Part 2:", mySeat);
