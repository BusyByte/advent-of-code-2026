import { mkdir, writeFile } from "node:fs/promises";

const dayArg = process.argv[2];

if (!dayArg || !/^\d{1,2}$/.test(dayArg)) {
  throw new Error("Usage: npm run new:day -- 1");
}

const day = dayArg.padStart(2, "0");
const solutionPath = `src/days/day-${day}.js`;
const testPath = `test/days/day-${day}.test.js`;
const inputPath = `inputs/day-${day}.txt`;

await Promise.all([
  mkdir("src/days", { recursive: true }),
  mkdir("test/days", { recursive: true }),
  mkdir("inputs", { recursive: true }),
]);

const files = [
  [
    solutionPath,
    `export function solve(input) {
  // TODO: Solve day ${Number(day)}.
  return input.trim();
}
`,
  ],
  [
    testPath,
    `import test from "node:test";
import assert from "node:assert/strict";
import { solve } from "../../src/days/day-${day}.js"

test("day ${Number(day)} example", () => {
  assert.equal(solve("example input"), "example output");
});
`,
  ],
  [inputPath, ""],
];

for (const [path, contents] of files) {
  try {
    await writeFile(path, contents, { flag: "wx" });
    console.log(`Created ${path}`);
  } catch (error) {
    if (error.code === "EEXIST") {
      console.error(`Skipped ${path} (already exists)`);
    } else {
      throw error;
    }
  }
}

