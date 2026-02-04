"use client";
import Link from "next/link";
import { DollarSign, ShoppingCart, Users, Package, TrendingUp, Settings, ClipboardList, Box } from "lucide-react";
import { motion } from "framer-motion";

export function AdminDashboard({ stats, recentOrders, topProducts }: any) {
  const statCards = [
    { label: "Ventas Totales", value: `$${(stats?.totalSales ?? 0).toFixed(2)}`, icon: DollarSign, color: "from-green-500 to-emerald-500" },
    { label: "Pedidos", value: stats?.totalOrders ?? 0, icon: ShoppingCart, color: "from-violet-500 to-purple-500" },
    { label: "Clientes", value: stats?.totalCustomers ?? 0, icon: Users, color: "from-blue-500 to-cyan-500" },
    { label: "Productos", value: stats?.totalProducts ?? 0, icon: Package, color: "from-amber-500 to-orange-500" },
  ];
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm"><div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center"><h1 className="text-2xl font-bold text-gray-900">Panel de Administración</h1><Link href="/" className="text-violet-600 hover:text-violet-700">Volver a la tienda</Link></div></header>
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, i) => (<motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className={`bg-gradient-to-br ${stat.color} text-white rounded-xl p-6 shadow-lg`}><stat.icon className="w-8 h-8 mb-2 opacity-80" /><p className="text-3xl font-bold">{stat.value}</p><p className="text-sm opacity-80">{stat.label}</p></motion.div>))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Link href="/admin/productos" className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow flex items-center gap-4"><Box className="w-12 h-12 text-violet-600" /><div><h3 className="font-bold text-lg">Gestionar Productos</h3><p className="text-gray-600">Agregar, editar y eliminar</p></div></Link>
          <Link href="/admin/pedidos" className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow flex items-center gap-4"><ClipboardList className="w-12 h-12 text-violet-600" /><div><h3 className="font-bold text-lg">Gestionar Pedidos</h3><p className="text-gray-600">Ver y actualizar estado</p></div></Link>
          <Link href="/admin/clientes" className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow flex items-center gap-4"><Users className="w-12 h-12 text-violet-600" /><div><h3 className="font-bold text-lg">Ver Clientes</h3><p className="text-gray-600">Lista de clientes registrados</p></div></Link>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6"><h3 className="font-bold text-lg mb-4 flex items-center gap-2"><ShoppingCart className="w-5 h-5" />Pedidos Recientes</h3><div className="space-y-3">{(recentOrders ?? []).map((order: any) => (<div key={order?.id ?? ''} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"><div><p className="font-medium">{order?.orderNumber ?? ''}</p><p className="text-sm text-gray-500">{order?.user?.name ?? order?.user?.email ?? ''}</p></div><span className="font-bold">${(order?.total ?? 0).toFixed(2)}</span></div>))}</div></div>
          <div className="bg-white rounded-xl shadow-md p-6"><h3 className="font-bold text-lg mb-4 flex items-center gap-2"><TrendingUp className="w-5 h-5" />Productos Más Vendidos</h3><div className="space-y-3">{(topProducts ?? []).map((item: any, i: number) => (<div key={i} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"><span className="font-medium">{item?.product?.name ?? 'Producto'}</span><span className="text-violet-600 font-bold">{item?.totalSold ?? 0} vendidos</span></div>))}</div></div>
        </div>
      </main>
    </div>
  );
}
