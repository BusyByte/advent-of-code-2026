import test from "node:test";
import assert from "node:assert/strict";
import { solve, distance } from "../../src/days/day-02.js"


test("distance vb", () => {
  assert.equal(distance("v", "b"), 5);
});


test("day 2 example 1", () => {
  assert.equal(solve("rybryb"), 32);
});


test("day 2 example 2", () => {
  assert.equal(solve("vrvbvg"), 33);
});


test("day 2 example 3", () => {
  assert.equal(solve("groovyyoyo"), 55);
});


test("day 2 example 4", () => {
  assert.equal(solve("roygbvroygbvroygbv"), 103);
});