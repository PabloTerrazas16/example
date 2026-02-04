"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import toast from "react-hot-toast";

const statusColors: Record<string, string> = { PENDING: "bg-yellow-100 text-yellow-800", PROCESSING: "bg-blue-100 text-blue-800", SHIPPED: "bg-purple-100 text-purple-800", DELIVERED: "bg-green-100 text-green-800", CANCELLED: "bg-red-100 text-red-800" };
const statusLabels: Record<string, string> = { PENDING: "Pendiente", PROCESSING: "Procesando", SHIPPED: "Enviado", DELIVERED: "Entregado", CANCELLED: "Cancelado" };

export function OrdersManager({ orders: initial }: { orders: any[] }) {
  const [orders, setOrders] = useState(initial ?? []);
  const [search, setSearch] = useState("");
  const filtered = orders.filter(o => o?.orderNumber?.toLowerCase?.()?.includes?.(search?.toLowerCase?.()) || o?.user?.email?.toLowerCase?.()?.includes?.(search?.toLowerCase?.()));
  const updateStatus = async (id: string, status: string) => {
    const res = await fetch(`/api/admin/orders/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
    if (res?.ok) { toast.success("Estado actualizado"); setOrders(orders.map(o => o?.id === id ? { ...o, status } : o)); } else { toast.error("Error"); }
  };
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm"><div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4"><Link href="/admin" className="text-gray-600 hover:text-gray-900"><ArrowLeft className="w-6 h-6" /></Link><h1 className="text-2xl font-bold">Pedidos</h1></div></header>
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6 relative"><input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por número o email..." className="w-full md:w-96 pl-10 pr-4 py-2 border rounded-lg" /><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" /></div>
        <div className="space-y-4">{filtered.map(order => (<div key={order?.id ?? ''} className="bg-white rounded-xl shadow-md p-4"><div className="flex flex-wrap justify-between items-start gap-4 mb-3"><div><p className="font-bold text-violet-600">{order?.orderNumber ?? ''}</p><p className="text-sm text-gray-500">{order?.user?.name ?? ''} - {order?.user?.email ?? ''}</p><p className="text-sm text-gray-500">{new Date(order?.createdAt ?? '').toLocaleString()}</p></div><div className="flex items-center gap-3"><select value={order?.status ?? ''} onChange={e => updateStatus(order?.id ?? '', e.target.value)} className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[order?.status ?? ''] ?? ''}`}>{Object.entries(statusLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div></div><div className="border-t pt-3"><p className="text-sm text-gray-600 mb-2">Envío: {order?.shippingAddress ?? ''}, {order?.shippingCity ?? ''}</p><p className="font-bold">Total: ${(order?.total ?? 0).toFixed(2)} ({order?.items?.length ?? 0} items)</p></div></div>))}</div>
      </main>
    </div>
  );
}
