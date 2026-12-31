export function calculateInvoice(items, discount = 0) {
  if (items.length === 0) throw new Error("الفاتورة فارغة");
  if (new Set(items.map((i) => i.productId)).size !== items.length) {
    throw new Error("المنتج مكرر في الفاتورة");
  }

  const lines = items.map(({ productId, name, price, quantity, stock }) => {
    if (!Number.isInteger(quantity) || quantity <= 0) throw new Error(`كمية غير صحيحة: ${name}`);
    if (quantity > stock) throw new Error(`المخزون لا يكفي: ${name}`);
    return { productId, productNameAtTime: name, unitPriceAtTime: price, quantity };
  });

  const subtotal = lines.reduce((sum, l) => sum + l.unitPriceAtTime * l.quantity, 0);
  if (discount < 0 || discount > subtotal) throw new Error("خصم غير صحيح");

  return { lines, subtotal, discount, total: subtotal - discount };
}