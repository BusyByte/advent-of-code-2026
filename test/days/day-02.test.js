import test from "node:test";
import assert from "node:assert/strict";
import { solve, distance } from "../../src/days/day-02.js"


test("distance vb", () => {
  assert.equal(distance("v", "b"), 5);
});


test("day 2 example 1", () => {
  assert.equal(solve("obbvb"), 16);
});


test("day 2 example 2", () => {
  assert.equal(solve("roygbv"), 11);
});


test("day 2 example 3", () => {
  assert.equal(solve("vbgyor"), 30);
});


test("day 2 example 4", () => {
  assert.equal(solve("vvvvvv"), 35);
});