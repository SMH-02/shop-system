import test from "node:test";
import assert from "node:assert";
import { summarize } from "./finance.js";

const list = [
  { amount: 150, direction: "in" },
  { amount: 300, direction: "out" },
];

test("يحسب الداخل والخارج والرصيد", () => {
  const result = summarize(list, { role: "admin" });
  assert.deepStrictEqual(result, { totalIn: 150, totalOut: 300, balance: -150 });
});

test("البائع لا يرى الملخص المالي", () => {
  assert.throws(() => summarize(list, { role: "staff" }));
});