import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-options";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import Link from "next/link";
import { ArrowLeft, User, Mail, Calendar } from "lucide-react";
export const dynamic = "force-dynamic";

export default async function AdminClientesPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user || (session.user as any).role !== "ADMIN") redirect("/");
  const customers = await prisma.user.findMany({ where: { role: "USER" }, include: { _count: { select: { orders: true } } }, orderBy: { createdAt: "desc" } });
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm"><div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4"><Link href="/admin" className="text-gray-600 hover:text-gray-900"><ArrowLeft className="w-6 h-6" /></Link><h1 className="text-2xl font-bold">Clientes</h1></div></header>
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-md overflow-hidden"><table className="w-full"><thead className="bg-gray-50"><tr><th className="px-4 py-3 text-left">Cliente</th><th className="px-4 py-3 text-left">Email</th><th className="px-4 py-3 text-left">Registro</th><th className="px-4 py-3 text-left">Pedidos</th></tr></thead><tbody>{(customers ?? []).map(c => (<tr key={c?.id ?? ''} className="border-t"><td className="px-4 py-3 flex items-center gap-2"><User className="w-5 h-5 text-gray-400" />{c?.name ?? 'Sin nombre'}</td><td className="px-4 py-3 flex items-center gap-2"><Mail className="w-4 h-4 text-gray-400" />{c?.email ?? ''}</td><td className="px-4 py-3 flex items-center gap-2"><Calendar className="w-4 h-4 text-gray-400" />{new Date(c?.createdAt ?? '').toLocaleDateString()}</td><td className="px-4 py-3"><span className="bg-violet-100 text-violet-800 px-2 py-1 rounded-full text-sm">{c?._count?.orders ?? 0}</span></td></tr>))}</tbody></table></div>
      </main>
    </div>
  );
}
