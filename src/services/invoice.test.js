import test from "node:test";
import assert from "node:assert";
import { calculateInvoice } from "./invoice.js";

const phone = { productId: 1, name: "تلفون", price: 1000, quantity: 1, stock: 3 };

test("يحسب المجموع بعد الخصم", () => {
  assert.strictEqual(calculateInvoice([phone], 50).total, 950);
});

test("يرفض كمية أكبر من المخزون", () => {
  assert.throws(() => calculateInvoice([{ ...phone, quantity: 4 }]));
});