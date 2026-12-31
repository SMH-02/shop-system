import { calculateInvoice } from "./invoice.js";

export class SaleService {
  constructor(repository, maxStaffDiscount) {
    this.repository = repository;
    this.maxStaffDiscount = maxStaffDiscount;
  }

  async sell({ user, items, discount = 0 }) {
    if (!["admin", "staff"].includes(user.role)) throw new Error("غير مصرح");
    if (user.role === "staff" && discount > this.maxStaffDiscount) {
      throw new Error("الخصم يحتاج موافقة المدير");
    }

    return this.repository.runInTransaction(async (tx) => {
      const fullItems = [];
      for (const { productId, quantity } of items) {
        const product = await tx.findProduct(productId);
        if (!product) throw new Error("المنتج غير موجود");
        fullItems.push({ productId, quantity, name: product.name, price: product.price, stock: product.quantity });
      }

      const invoice = calculateInvoice(fullItems, discount);
      const invoiceId = await tx.saveInvoice({ ...invoice, sellerId: user.id });
      for (const line of invoice.lines) await tx.decreaseStock(line.productId, line.quantity);
      await tx.saveTransaction({ amount: invoice.total, direction: "in", type: "sale", referenceId: invoiceId });

      return { invoiceId, total: invoice.total };
    });
  }
}