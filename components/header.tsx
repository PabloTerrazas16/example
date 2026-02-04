"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useState, useEffect } from "react";
import { ShoppingCart, User, Menu, X, Search, LogOut, Package, Shield, Home, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Header() {
  const { data: session, status } = useSession() || {};
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (session?.user?.id) {
      fetchCartCount();
    }
  }, [session?.user?.id]);

  const fetchCartCount = async () => {
    try {
      const res = await fetch("/api/cart");
      if (res.ok) {
        const data = await res.json();
        const count = data?.items?.reduce((acc: number, item: any) => acc + (item?.quantity ?? 0), 0) ?? 0;
        setCartCount(count);
      }
    } catch (error) {
      console.error("Error fetching cart:", error);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery?.trim()) {
      window.location.href = `/productos?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-teal-500 rounded-lg flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-violet-600 to-teal-500 bg-clip-text text-transparent hidden sm:block">
              TiendaOnline
            </span>
          </Link>

          {/* Search Bar - Desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Buscar productos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-full focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
          </form>

          {/* Nav Links - Desktop */}
          <nav className="hidden md:flex items-center gap-4">
            <Link href="/" className="flex items-center gap-1 text-gray-600 hover:text-violet-600 transition-colors">
              <Home className="w-4 h-4" />
              <span>Inicio</span>
            </Link>
            <Link href="/productos" className="flex items-center gap-1 text-gray-600 hover:text-violet-600 transition-colors">
              <ShoppingBag className="w-4 h-4" />
              <span>Productos</span>
            </Link>
            <Link href="/seguimiento" className="flex items-center gap-1 text-gray-600 hover:text-violet-600 transition-colors">
              <Package className="w-4 h-4" />
              <span>Seguimiento</span>
            </Link>
            
            {status === "authenticated" && session?.user ? (
              <>
                {(session.user as any)?.role === "ADMIN" && (
                  <Link href="/admin" className="flex items-center gap-1 text-gray-600 hover:text-violet-600 transition-colors">
                    <Shield className="w-4 h-4" />
                    <span>Admin</span>
                  </Link>
                )}
                <Link href="/carrito" className="relative p-2 text-gray-600 hover:text-violet-600 transition-colors">
                  <ShoppingCart className="w-6 h-6" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-violet-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </Link>
                <Link href="/perfil" className="p-2 text-gray-600 hover:text-violet-600 transition-colors">
                  <User className="w-6 h-6" />
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="flex items-center gap-1 text-gray-600 hover:text-red-600 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Salir</span>
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-gray-600 hover:text-violet-600 transition-colors">
                  Iniciar Sesión
                </Link>
                <Link href="/registro" className="btn-primary">
                  Registrarse
                </Link>
              </>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-600"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-4 py-4 space-y-3">
              <form onSubmit={handleSearch} className="mb-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Buscar productos..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-full focus:ring-2 focus:ring-violet-500 outline-none"
                  />
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
              </form>
              
              <Link href="/" className="block py-2 text-gray-600" onClick={() => setMobileMenuOpen(false)}>Inicio</Link>
              <Link href="/productos" className="block py-2 text-gray-600" onClick={() => setMobileMenuOpen(false)}>Productos</Link>
              <Link href="/seguimiento" className="block py-2 text-gray-600" onClick={() => setMobileMenuOpen(false)}>Seguimiento</Link>
              
              {status === "authenticated" && session?.user ? (
                <>
                  {(session.user as any)?.role === "ADMIN" && (
                    <Link href="/admin" className="block py-2 text-gray-600" onClick={() => setMobileMenuOpen(false)}>Admin</Link>
                  )}
                  <Link href="/carrito" className="block py-2 text-gray-600" onClick={() => setMobileMenuOpen(false)}>Carrito ({cartCount})</Link>
                  <Link href="/perfil" className="block py-2 text-gray-600" onClick={() => setMobileMenuOpen(false)}>Mi Perfil</Link>
                  <button onClick={() => signOut({ callbackUrl: "/" })} className="block py-2 text-red-600">Cerrar Sesión</button>
                </>
              ) : (
                <>
                  <Link href="/login" className="block py-2 text-gray-600" onClick={() => setMobileMenuOpen(false)}>Iniciar Sesión</Link>
                  <Link href="/registro" className="block py-2 btn-primary text-center" onClick={() => setMobileMenuOpen(false)}>Registrarse</Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
