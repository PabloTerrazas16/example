"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Plus, Edit, Trash2, Search } from "lucide-react";
import toast from "react-hot-toast";
import { ProductType, CategoryType } from "@/lib/types";

export function ProductsManager({ products: initial, categories }: { products: ProductType[]; categories: CategoryType[] }) {
  const [products, setProducts] = useState(initial ?? []);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<ProductType | null>(null);
  const [form, setForm] = useState({ name: "", slug: "", description: "", price: "", image: "", stock: "", categoryId: "", featured: false });
  const filtered = products.filter(p => p?.name?.toLowerCase?.()?.includes?.(search?.toLowerCase?.()) ?? false);
  const openNew = () => { setEditing(null); setForm({ name: "", slug: "", description: "", price: "", image: "", stock: "", categoryId: categories[0]?.id ?? "", featured: false }); setShowModal(true); };
  const openEdit = (p: ProductType) => { setEditing(p); setForm({ name: p?.name ?? "", slug: p?.slug ?? "", description: p?.description ?? "", price: String(p?.price ?? ""), image: p?.image ?? "", stock: String(p?.stock ?? ""), categoryId: p?.categoryId ?? "", featured: p?.featured ?? false }); setShowModal(true); };
  const handleSubmit = async (e: React.FormEvent) => {
    e?.preventDefault?.();
    const payload = { ...form, price: parseFloat(form.price), stock: parseInt(form.stock) };
    const res = await fetch(editing ? `/api/admin/products/${editing.id}` : "/api/admin/products", { method: editing ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    if (res?.ok) { toast.success(editing ? "Actualizado" : "Creado"); window.location.reload(); } else { toast.error("Error"); }
  };
  const handleDelete = async (id: string) => {
    if (!confirm("¿Eliminar producto?")) return;
    const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    if (res?.ok) { toast.success("Eliminado"); setProducts(products.filter(p => p?.id !== id)); } else { toast.error("Error"); }
  };
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm"><div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center"><div className="flex items-center gap-4"><Link href="/admin" className="text-gray-600 hover:text-gray-900"><ArrowLeft className="w-6 h-6" /></Link><h1 className="text-2xl font-bold">Productos</h1></div><button onClick={openNew} className="btn-primary flex items-center gap-2"><Plus className="w-5 h-5" />Nuevo</button></div></header>
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6 relative"><input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar..." className="w-full md:w-96 pl-10 pr-4 py-2 border rounded-lg" /><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" /></div>
        <div className="bg-white rounded-xl shadow-md overflow-hidden"><table className="w-full"><thead className="bg-gray-50"><tr><th className="px-4 py-3 text-left">Producto</th><th className="px-4 py-3 text-left">Categoría</th><th className="px-4 py-3 text-left">Precio</th><th className="px-4 py-3 text-left">Stock</th><th className="px-4 py-3">Acciones</th></tr></thead><tbody>{filtered.map(p => (<tr key={p?.id ?? ''} className="border-t"><td className="px-4 py-3 flex items-center gap-3"><div className="relative w-12 h-12 rounded overflow-hidden"><Image src={p?.image ?? ''} alt={p?.name ?? ''} fill className="object-cover" /></div><span className="font-medium">{p?.name ?? ''}</span></td><td className="px-4 py-3">{p?.category?.name ?? ''}</td><td className="px-4 py-3">${(p?.price ?? 0).toFixed(2)}</td><td className="px-4 py-3">{p?.stock ?? 0}</td><td className="px-4 py-3 text-center"><button onClick={() => openEdit(p)} className="p-2 text-blue-600 hover:bg-blue-50 rounded"><Edit className="w-4 h-4" /></button><button onClick={() => handleDelete(p?.id ?? '')} className="p-2 text-red-600 hover:bg-red-50 rounded"><Trash2 className="w-4 h-4" /></button></td></tr>))}</tbody></table></div>
      </main>
      {showModal && (<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"><div className="bg-white rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto"><h2 className="text-xl font-bold mb-4">{editing ? "Editar" : "Nuevo"} Producto</h2><form onSubmit={handleSubmit} className="space-y-4"><input type="text" placeholder="Nombre" value={form.name} onChange={e => setForm({...form, name: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, '-')})} className="input-field" required /><input type="text" placeholder="Slug" value={form.slug} onChange={e => setForm({...form, slug: e.target.value})} className="input-field" required /><textarea placeholder="Descripción" value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="input-field" rows={3} required /><div className="grid grid-cols-2 gap-4"><input type="number" step="0.01" placeholder="Precio" value={form.price} onChange={e => setForm({...form, price: e.target.value})} className="input-field" required /><input type="number" placeholder="Stock" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} className="input-field" required /></div><input type="url" placeholder="URL Imagen" value={form.image} onChange={e => setForm({...form, image: e.target.value})} className="input-field" required /><select value={form.categoryId} onChange={e => setForm({...form, categoryId: e.target.value})} className="input-field">{categories.map(c => <option key={c?.id ?? ''} value={c?.id ?? ''}>{c?.name ?? ''}</option>)}</select><label className="flex items-center gap-2"><input type="checkbox" checked={form.featured} onChange={e => setForm({...form, featured: e.target.checked})} />Destacado</label><div className="flex gap-3"><button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2 border rounded-lg">Cancelar</button><button type="submit" className="flex-1 btn-primary">Guardar</button></div></form></div></div>)}
    </div>
  );
}
