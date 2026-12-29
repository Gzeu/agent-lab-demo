import test from "node:test";
import assert from "node:assert/strict";
import { greet } from "../index.js";

test("greet", () => {
  assert.equal(greet("perchance"), "Salut, perchance!");
});

test("greet with empty string", () => {
  assert.equal(greet(""), "Salut, !");
});
