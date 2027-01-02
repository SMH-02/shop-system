import test from "node:test";
import assert from "node:assert";
import { changeStatus } from "./repairStatus.js";

const staff = { role: "staff" };

test("الجهاز الجاهز يمكن تسليمه", () => {
  assert.strictEqual(changeStatus({ status: "ready" }, "delivered", staff).status, "delivered");
});

test("لا تسليم قبل أن يصير جاهزاً", () => {
  assert.throws(() => changeStatus({ status: "repairing" }, "delivered", staff));
});