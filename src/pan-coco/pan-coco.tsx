import { useState } from "react";

export default function PanCocoPage() {
  // Datos simulados de productos para que se vea lleno de vida
  const [productos] = useState([
    { id: 1, nombre: "Pan de Coco Tradicional", precio: "$2.50", stock: 45, imagen: "🥥" },
    { id: 2, nombre: "Roles de Coco y Canela", precio: "$3.00", stock: 18, imagen: "🌀" },
    { id: 3, nombre: "Pastel de Coco Supremo", precio: "$15.00", stock: 5, imagen: "🎂" },
    { id: 4, nombre: "Galletas de Coco Crujientes", precio: "$1.20", stock: 80, imagen: "🍪" },
  ]);

  return (
    <div className="min-h-screen bg-slate-50 p-6 font-sans text-slate-800">
      {/* Encabezado Principal */}
      <header className="mb-8 flex items-center justify-between border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 flex items-center gap-2">
            🥥 Pan Coco <span className="text-sm font-medium px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">Especialidad</span>
          </h1>
          <p className="mt-1 text-sm text-slate-500">Gestiona el inventario y catálogo de productos a base de coco.</p>
        </div>
        <button className="bg-amber-600 hover:bg-amber-700 text-white font-medium px-4 py-2 rounded-xl shadow-sm transition-all text-sm">
          + Agregar Producto
        </button>
      </header>

      {/* Tarjetas de Resumen Estadístico (KPIs) */}
      <section className="grid gap-5 md:grid-cols-3 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Variedad de Productos</p>
            <p className="text-2xl font-bold text-slate-800 mt-1">{productos.length} Tipos</p>
          </div>
          <span className="p-3 bg-amber-50 text-amber-600 rounded-xl text-xl">📋</span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Stock Total disponible</p>
            <p className="text-2xl font-bold text-slate-800 mt-1">148 Unidades</p>
          </div>
          <span className="p-3 bg-emerald-50 text-emerald-600 rounded-xl text-xl">📦</span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Estado del Horno</p>
            <p className="text-2xl font-bold text-emerald-600 mt-1 flex items-center gap-1.5 text-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse inline-block"></span>
              Produciendo
            </p>
          </div>
          <span className="p-3 bg-orange-50 text-orange-600 rounded-xl text-xl">🔥</span>
        </div>
      </section>

      {/* Galería Dinámica de Productos */}
      <h2 className="text-lg font-bold text-slate-900 mb-4">Catálogo en Vitrina</h2>
      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {productos.map((prod) => (
          <div key={prod.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-all group flex flex-col justify-between">
            <div className="p-5">
              <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                {prod.imagen}
              </div>
              <h3 className="font-bold text-slate-800 text-base leading-tight mb-1">{prod.nombre}</h3>
              <p className="text-xs text-slate-400">ID: #000{prod.id}</p>
            </div>
            
            <div className="bg-slate-50 px-5 py-3 border-t border-slate-100 flex items-center justify-between text-sm">
              <span className="font-extrabold text-slate-900 text-base">{prod.precio}</span>
              <span className={`text-xs font-medium px-2 py-0.5 rounded ${prod.stock < 10 ? 'bg-rose-100 text-rose-700' : 'bg-slate-200/70 text-slate-600'}`}>
                {prod.stock} disp.
              </span>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
