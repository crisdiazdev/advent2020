// Day 4 
// This one is just parsing passports and checking if they’re valid
// Docs: fs.readFileSync (Node), split() + regex stuff (MDN)

const fs = require("fs");

// Read the whole file and split passports by blank lines
const raw = fs.readFileSync("inputs/day04.txt", "utf-8").trim();
const passportBlocks = raw.split(/\r?\n\r?\n/);

// These fields have to exist (cid doesn't matter)
const required = ["byr", "iyr", "eyr", "hgt", "hcl", "ecl", "pid"];

// Take one passport block and turn it into an object
function parsePassport(block) {
  // Fields are separated by spaces or newlines
  const pairs = block.split(/\s+/);
  const passport = {};

  for (const pair of pairs) {
    const [key, value] = pair.split(":");
    passport[key] = value;
  }

  return passport;
}

// Just checks if all required fields are present
function hasRequiredFields(passport) {
  return required.every((field) => passport[field] !== undefined);
}

// PART 2 CHECKS

// Year has to be 4 digits and in a certain range
function isYearInRange(str, min, max) {
  if (!/^\d{4}$/.test(str)) return false;
  const year = Number(str);
  return year >= min && year <= max;
}

// Height is annoying: number + cm or in
function isValidHeight(hgt) {
  const match = /^(\d+)(cm|in)$/.exec(hgt);
  if (!match) return false;

  const value = Number(match[1]);
  const unit = match[2];

  if (unit === "cm") return value >= 150 && value <= 193;
  return value >= 59 && value <= 76;
}

function isValidHairColor(hcl) {
  return /^#[0-9a-f]{6}$/.test(hcl);
}

function isValidEyeColor(ecl) {
  return /^(amb|blu|brn|gry|grn|hzl|oth)$/.test(ecl);
}

function isValidPassportId(pid) {
  return /^\d{9}$/.test(pid);
}

// Full passport check for Part 2
function isValidPassport(passport) {
  // If it’s missing fields, it’s already invalid
  if (!hasRequiredFields(passport)) return false;

  return (
    isYearInRange(passport.byr, 1920, 2002) &&
    isYearInRange(passport.iyr, 2010, 2020) &&
    isYearInRange(passport.eyr, 2020, 2030) &&
    isValidHeight(passport.hgt) &&
    isValidHairColor(passport.hcl) &&
    isValidEyeColor(passport.ecl) &&
    isValidPassportId(passport.pid)
  );
}

// Parse all passports into objects
const passports = passportBlocks.map(parsePassport);

// PART 1
// Just check if all required fields exist
let part1 = 0;
for (const passport of passports) {
  if (hasRequiredFields(passport)) part1++;
}

// PART 2
// Same as Part 1 but with stricter rules
let part2 = 0;
for (const passport of passports) {
  if (isValidPassport(passport)) part2++;
}

console.log("Part 1:", part1);
console.log("Part 2:", part2);
