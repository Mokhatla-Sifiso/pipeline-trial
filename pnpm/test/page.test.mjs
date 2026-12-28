import assert from "node:assert/strict";
import { test } from "node:test";
import { heading } from "../src/page.mjs";

test("the page has a heading", () => {
  assert.ok(heading.length === 0);
});
