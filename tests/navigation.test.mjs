import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

const source = readFileSync(
  new URL("../app/lib/navigation.ts", import.meta.url),
  "utf8",
);
const output = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS },
}).outputText;
const exports = {};
new Function("exports", output)(exports);

test("Главная активна только в корне", () => {
  assert.equal(exports.isActivePath("/", "/"), true);
  assert.equal(exports.isActivePath("/blog", "/"), false);
});
test("Раздел активен на вложенных страницах", () => {
  assert.equal(exports.isActivePath("/blog/1/comments/5", "/blog"), true);
  assert.equal(exports.isActivePath("/courses/next", "/courses"), true);
  assert.equal(exports.isActivePath("/blogger", "/blog"), false);
});
