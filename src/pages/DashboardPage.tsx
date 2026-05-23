import { useDashboardSummary } from "../api/dashboard.queries";
import SalesChart from "../charts/SalesChart";
import ProductsChart from "../charts/ProductsChart";
import AnalyticsChart from "../charts/AnalyticsChart"; 

export default function DashboardPage() {
  const { data, isLoading } = useDashboardSummary();

  if (isLoading) {
    return <p className="p-6">Cargando dashboard...</p>;
  }

  return (
    <div className="space-y-6">
      
      {/* 🔹 ENCABEZADO */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
        <p className="text-slate-500">Indicadores simulados para análisis visual.</p>
      </div>

      {/* 📊 SECCIÓN DE TARJETAS INDICADORAS SUPERIORES */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-blue-600 text-white rounded-xl p-4 shadow">
          <p className="text-sm font-medium opacity-90">Completed</p>
          <h2 className="text-4xl font-bold mt-1">{data?.completed}</h2>
        </div>
        <div className="bg-amber-500 text-white rounded-xl p-4 shadow">
          <p className="text-sm font-medium opacity-90">Pending</p>
          <h2 className="text-4xl font-bold mt-1">{data?.pending}</h2>
        </div>
        <div className="bg-rose-500 text-white rounded-xl p-4 shadow">
          <p className="text-sm font-medium opacity-90">Cancelled</p>
          <h2 className="text-4xl font-bold mt-1">{data?.cancelled}</h2>
        </div>
      </div>

      {/* 📈 SECCIÓN DE CUADROS ESTADÍSTICOS */}
      <div className="space-y-6">
        
        {/* Fila Superior: Los dos gráficos iniciales lado a lado */}
        <div className="grid lg:grid-cols-2 gap-4">
          
          {/* Panel Izquierdo: Gráfico de Barras */}
          <div className="bg-white rounded-xl border p-4 shadow-sm">
            <h2 className="text-xl font-semibold mb-4 text-slate-800">Ventas mensuales</h2>
            <SalesChart data={data?.monthlySales ?? []} />
          </div>

          {/* Panel Derecho: Gráfico de Dona */}
          <div className="bg-white rounded-xl border p-4 shadow-sm">
            <h2 className="text-xl font-semibold mb-4 text-slate-800">Productos más vendidos</h2>
            <ProductsChart data={data?.topProducts ?? []} />
          </div>

        </div>

        {/* Fila Inferior: Tercer gráfico corregido con 'monthlySales' */}
        <div className="bg-white rounded-xl border p-4 shadow-sm">
          <h2 className="text-xl font-semibold mb-4 text-slate-800">Grafica</h2>
          <AnalyticsChart data={data?.monthlySales ?? []} />
        </div>

      </div>

    </div>
  );
}
