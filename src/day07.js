// Day 7 
// This problem is bags inside bags forever
// Docs: fs.readFileSync (Node), Map / Set / regex (MDN)

const fs = require("fs");

// Read all the rules, one per line
const lines = fs.readFileSync("inputs/day07.txt", "utf-8")
  .trim()
  .split(/\r?\n/);

// Two maps because one isn’t enough:
// containsGraph: what each bag directly holds
// parentsGraph: which bags can hold a given bag
const containsGraph = new Map();
const parentsGraph = new Map();

for (const line of lines) {
  const [parentPart, rest] = line.split(" bags contain ");
  const parent = parentPart.trim();

  const children = [];

  // If it says "no other bags", we’re done with this one
  if (!rest.startsWith("no other bags")) {
    const parts = rest.split(", ");

    for (const part of parts) {
      // Pull out the number + color from strings like:
      // "2 muted yellow bags."
      const match = /^(\d+)\s+(.+?)\s+bag/.exec(part);
      if (!match) continue;

      const count = Number(match[1]);
      const color = match[2];

      children.push({ color, count });

      // Also keep track of who can contain this bag (reverse lookup)
      if (!parentsGraph.has(color)) parentsGraph.set(color, []);
      parentsGraph.get(color).push(parent);
    }
  }

  containsGraph.set(parent, children);
}

// PART 1
// Start from "shiny gold" and work backwards to see
// how many different bags could eventually contain it
const target = "shiny gold";
const stack = [target];
const seen = new Set();

while (stack.length > 0) {
  const curr = stack.pop();
  const parents = parentsGraph.get(curr) || [];

  for (const p of parents) {
    if (!seen.has(p)) {
      seen.add(p);
      stack.push(p);
    }
  }
}

console.log("Part 1:", seen.size);

// PART 2
// Now count how many bags are inside one shiny gold bag
// This gets recursive real fast, so memo saves time
const memo = new Map();

function countInside(color) {
  if (memo.has(color)) return memo.get(color);

  const children = containsGraph.get(color) || [];
  let total = 0;

  for (const child of children) {
    // Count the bags themselves + whatever they contain
    total += child.count + child.count * countInside(child.color);
  }

  memo.set(color, total);
  return total;
}

console.log("Part 2:", countInside(target));
