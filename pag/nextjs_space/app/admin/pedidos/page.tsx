import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-options";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { OrdersManager } from "./_components/orders-manager";
export const dynamic = "force-dynamic";

export default async function AdminPedidosPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user || (session.user as any).role !== "ADMIN") redirect("/");
  const orders = await prisma.order.findMany({ include: { user: true, items: { include: { product: true } } }, orderBy: { createdAt: "desc" } });
  return <OrdersManager orders={orders ?? []} />;
}
