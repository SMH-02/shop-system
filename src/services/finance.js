export function summarize(transactions, user) {
  if (user.role !== "admin") throw new Error("غير مصرح");

  let totalIn = 0;
  let totalOut = 0;
  for (const { amount, direction } of transactions) {
    if (direction === "in") totalIn += amount;
    else if (direction === "out") totalOut += amount;
    else throw new Error("اتجاه غير معروف");
  }

  return { totalIn, totalOut, balance: totalIn - totalOut };
}