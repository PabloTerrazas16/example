import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-options";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { ProductsManager } from "./_components/products-manager";
export const dynamic = "force-dynamic";

export default async function AdminProductosPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user || (session.user as any).role !== "ADMIN") redirect("/");
  const [products, categories] = await Promise.all([prisma.product.findMany({ include: { category: true }, orderBy: { createdAt: "desc" } }), prisma.category.findMany()]);
  return <ProductsManager products={products as any ?? []} categories={categories as any ?? []} />;
}
