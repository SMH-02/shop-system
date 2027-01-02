import test from "node:test";
import assert from "node:assert";
import { SaleService } from "./SaleService.js";

// قاعدة بيانات مزيفة للاختبار
function fakeRepository() {
  const saved = [];
  const tx = {
    findProduct: async () => ({ name: "تلفون", price: 1000, quantity: 2 }),
    saveInvoice: async () => 1,
    decreaseStock: async (id, quantity) => saved.push({ id, quantity }),
    saveTransaction: async (t) => saved.push(t),
  };
  return { saved, runInTransaction: (work) => work(tx) };
}

const sale = { items: [{ productId: 1, quantity: 1 }], discount: 100 };

test("البيع ينقص المخزون ويسجل حركة", async () => {
  const repo = fakeRepository();
  const result = await new SaleService(repo, 200).sell({ ...sale, user: { id: 5, role: "staff" } });
  assert.strictEqual(result.total, 900);
  assert.strictEqual(repo.saved.length, 2);
});

test("الزبون لا يستطيع البيع", async () => {
  const service = new SaleService(fakeRepository(), 200);
  await assert.rejects(service.sell({ ...sale, user: { id: 9, role: "customer" } }));
});