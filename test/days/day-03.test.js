import test from "node:test";
import assert from "node:assert/strict";
import { solve } from "../../src/days/day-03.js"

test("day 3 example 1", () => {
  const input = `
  #...#
  .....
  .....
  .....
  #...#
  `
  assert.equal(solve(input), 1);
});


test("day 3 example 2", () => {
  const input = `
  .#..#
  .....
  .....
  .#..#
  .....
  `
  assert.equal(solve(input), 1);
});



test("day 3 example 3", () => {
  const input = `
  .....
  .....
  .##..
  .##..
  .....
  `
  assert.equal(solve(input), 1);
});



test("day 3 example 4", () => {
  const input = `
  #.###
  .##.#
  ##.##
  .#.#.
  .##.#
  `
  assert.equal(solve(input), 1);
});


test("day 3 example 5", () => {
  const input = `
  #..#
  .##.
  .##.
  #..#
  `
  assert.equal(solve(input), 2);
});


test("day 3 example 6", () => {
  const input = `
  #...#
  .....
  ..#.#
  .....
  #.#.#
  `
  assert.equal(solve(input), 2);
});

test("day 3 example 7", () => {
  const input = `
  #...#..
  .......
  ..#...#
  .......
  #...#..
  .......
  ..#...#
  `
  assert.equal(solve(input), 2);
});

test("day 3 example 8", () => {
  const input = `
  .##..
  .##.#
  .....
  #.##.
  ..##.
  `
  assert.equal(solve(input), 2);
});
  
test("day 3 example 9", () => {
  const input = `
  .##..
  .##.#
  .....
  #.##.
  ..##.
  `
  assert.equal(solve(input), 5);
});
  
test("day 3 example 10", () => {
  const input = `
  #####
  #####
  #####
  #####
  #####
  `
  assert.equal(solve(input), 30);
});