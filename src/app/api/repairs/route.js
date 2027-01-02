import { prisma } from "@/services/saleRepository";
import { changeStatus } from "@/services/repairStatus";

export const dynamic = "force-dynamic";
const user = { role: "staff" }; // مؤقت لحد تسجيل الدخول
const fail = (message) => Response.json({ message }, { status: 400 });

export async function GET() {
  return Response.json(await prisma.repair.findMany({ orderBy: { id: "desc" } }));
}

export async function POST(request) {
  const { customer, device } = await request.json();
  if (!customer?.trim() || !device?.trim()) return fail("اكتب اسم الزبون والجهاز");
  await prisma.repair.create({ data: { customer, device } });
  return Response.json({ ok: true }, { status: 201 });
}

export async function PATCH(request) {
  const { id, status } = await request.json();
  const repair = Number.isInteger(id) && (await prisma.repair.findUnique({ where: { id } }));
  if (!repair) return fail("الجهاز غير موجود");
  try {
    const updated = changeStatus(repair, status, user);
    await prisma.repair.update({ where: { id }, data: { status: updated.status } });
    return Response.json({ ok: true });
  } catch (error) {
    return fail(error.message);
  }
}