import test from "node:test";
import assert from "node:assert/strict";
import { greet } from "../index.js";

test("greet", () => {
  assert.equal(greet("perchance"), "Salut, perchance!");
});

test("greet with empty string", () => {
  assert.equal(greet(""), "Salut, !");
});

test("greet with null or undefined", () => {
  assert.doesNotThrow(() => greet(null));
  assert.doesNotThrow(() => greet(undefined));
  assert.equal(greet(null), "Salut, !");
  assert.equal(greet(undefined), "Salut, !");
});
