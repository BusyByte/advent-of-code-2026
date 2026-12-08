import test from "node:test";
import assert from "node:assert/strict";
import { solve } from "../../src/days/day-01.js"

test("day 1 example", () => {
  const exampleInput = `
57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
  `
  const {threeMostCommon, threeLeastCommon} = solve(exampleInput); 
  assert.equal(threeMostCommon, 186276);
  assert.equal(threeLeastCommon, 193050);
});
