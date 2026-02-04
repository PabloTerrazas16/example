"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingCart, Star } from "lucide-react";
import { ProductType } from "@/lib/types";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";
import { useState } from "react";

interface ProductCardProps {
  product: ProductType;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { data: session } = useSession() || {};
  const [adding, setAdding] = useState(false);

  const addToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!session?.user) {
      toast.error("Inicia sesión para agregar al carrito");
      return;
    }

    setAdding(true);
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product?.id, quantity: 1 }),
      });

      if (res.ok) {
        toast.success("Agregado al carrito");
      } else {
        const data = await res.json();
        toast.error(data?.error ?? "Error al agregar");
      }
    } catch (error) {
      toast.error("Error al agregar al carrito");
    } finally {
      setAdding(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Link href={`/producto/${product?.slug ?? ''}`}>
        <div className="card group overflow-hidden">
          <div className="relative aspect-square bg-gray-100">
            <Image
              src={product?.image ?? '/placeholder.png'}
              alt={product?.name ?? 'Producto'}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            {product?.featured && (
              <div className="absolute top-2 left-2 bg-amber-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                <Star className="w-3 h-3" fill="currentColor" />
                Destacado
              </div>
            )}
            {(product?.stock ?? 0) === 0 && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <span className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold">Agotado</span>
              </div>
            )}
          </div>
          
          <div className="p-4">
            <p className="text-xs text-violet-600 font-medium mb-1">
              {product?.category?.name ?? 'Sin categoría'}
            </p>
            <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1">
              {product?.name ?? 'Producto'}
            </h3>
            <p className="text-sm text-gray-500 mb-3 line-clamp-2">
              {product?.description ?? ''}
            </p>
            
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold text-violet-600">
                ${(product?.price ?? 0).toFixed(2)}
              </span>
              <button
                onClick={addToCart}
                disabled={adding || (product?.stock ?? 0) === 0}
                className="p-2 bg-violet-100 text-violet-600 rounded-lg hover:bg-violet-600 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingCart className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
