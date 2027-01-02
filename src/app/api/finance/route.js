import { prisma } from "@/services/saleRepository";

export const dynamic = "force-dynamic";

export async function GET() {
  const rows = await prisma.transaction.findMany();
  return Response.json(
    rows.map((t) => ({
      id: t.id,
      amount: t.amount,
      direction: t.direction,
      note: t.note ?? (t.type === "sale" ? `بيع - فاتورة ${t.referenceId}` : ""),
    }))
  );
}

export async function POST(request) {
  const { amount, direction, note } = await request.json();
  if (!Number.isInteger(amount) || amount <= 0 || !["in", "out"].includes(direction) || !note?.trim()) {
    return Response.json({ message: "اكتب مبلغاً صحيحاً موجباً والسبب" }, { status: 400 });
  }
  const type = direction === "in" ? "payment" : "expense";
  await prisma.transaction.create({ data: { amount, direction, note, type } });
  return Response.json({ ok: true }, { status: 201 });
}