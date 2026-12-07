import { readFile } from "node:fs/promises";

const day = process.argv[2];

if (!day || !/^\d{1,2}$/.test(day)) {
  throw new Error("Usage: npm run run:day -- 1");
}

const dayNumber = day.padStart(2, "0");
const input = await readFile(`inputs/day-${dayNumber}.txt`, "utf8");
const { solve } = await import(`./src/days/day-${dayNumber}.js`);

console.log(solve(input));
