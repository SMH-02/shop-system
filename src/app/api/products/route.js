import { prisma } from "@/services/saleRepository";

export const dynamic = "force-dynamic";

export async function GET() {
  const products = await prisma.product.findMany({ where: { deletedAt: null } });
  return Response.json(
    products.map((p) => ({ productId: p.id, name: p.name, price: p.price, stock: p.quantity }))
  );
}