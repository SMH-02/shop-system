import { SaleService } from "@/services/SaleService";
import { saleRepository } from "@/services/saleRepository";

const service = new SaleService(saleRepository, 50);
const user = { id: 1, role: "staff" }; // مؤقت لحد تسجيل الدخول

export async function POST(request) {
  try {
    const { items } = await request.json();
    const result = await service.sell({ user, items });
    return Response.json(result, { status: 201 });
  } catch (error) {
    console.error(error);
    const message = error.constructor === Error ? error.message : "تعذر تنفيذ البيع";
    return Response.json({ message }, { status: 400 });
  }
}