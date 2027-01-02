import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();

export const saleRepository = {
  runInTransaction: (work) =>
    prisma.$transaction(
      (db) =>
        work({
          findProduct: (id) => db.product.findFirst({ where: { id, deletedAt: null } }),

          saveInvoice: async ({ lines, ...invoice }) => {
            const saved = await db.invoice.create({
              data: { ...invoice, items: { create: lines } },
            });
            return saved.id;
          },

          decreaseStock: async (id, quantity) => {
            const result = await db.product.updateMany({
              where: { id, quantity: { gte: quantity } },
              data: { quantity: { decrement: quantity } },
            });
            if (result.count === 0) throw new Error("المخزون لا يكفي");
          },

          saveTransaction: (data) => db.transaction.create({ data }),
        }),
      { maxWait: 10000, timeout: 20000 } // بالميلي ثانية
    ),
};