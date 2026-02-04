import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-options";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { AdminDashboard } from "./_components/admin-dashboard";
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user || (session.user as any).role !== "ADMIN") redirect("/");
  const [totalSales, totalOrders, totalCustomers, totalProducts, recentOrders, topProducts] = await Promise.all([
    prisma.order.aggregate({ _sum: { total: true } }),
    prisma.order.count(),
    prisma.user.count({ where: { role: "USER" } }),
    prisma.product.count(),
    prisma.order.findMany({ take: 5, orderBy: { createdAt: "desc" }, include: { user: true } }),
    prisma.orderItem.groupBy({ by: ["productId"], _sum: { quantity: true }, orderBy: { _sum: { quantity: "desc" } }, take: 5 }),
  ]);
  const topProductsWithDetails = await Promise.all(topProducts.map(async (item) => {
    const product = await prisma.product.findUnique({ where: { id: item.productId } });
    return { product, totalSold: item._sum.quantity ?? 0 };
  }));
  return <AdminDashboard stats={{ totalSales: totalSales._sum.total ?? 0, totalOrders, totalCustomers, totalProducts }} recentOrders={recentOrders} topProducts={topProductsWithDetails} />;
}
