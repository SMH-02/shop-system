import test from "node:test";
import assert from "node:assert";
import { queryList } from "./listTools.js";

const list = [
  { id: 1, amount: 50, direction: "in", note: "شاحن" },
  { id: 2, amount: 300, direction: "out", note: "إيجار" },
];

test("يفلتر حسب الاتجاه", () => {
  assert.strictEqual(queryList(list, { direction: "out" }).items[0].id, 2);
});

test("يقسم على صفحات", () => {
  assert.strictEqual(queryList(list, { pageSize: 1 }).pages, 2);
});