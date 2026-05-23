import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement, // 💡 Necesario para el gráfico de dona
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";

// 1. Registro global de componentes para ambos gráficos
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

export default function AnalyticsPage() {
  
  // ==========================================
  // CONFIGURACIÓN GRÁFICO 1: VENTAS (BARRAS)
  // ==========================================
  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top" as const,
      },
    },
    scales: {
      y: {
        min: 0,
        max: 3500,
        ticks: { stepSize: 500 },
      },
    },
  };

  const barLabels = ["Enero", "Febrero", "Marzo", "Abril", "Mayo"];

  const barData = {
    labels: barLabels,
    datasets: [
      {
        label: "Ventas mensuales",
        data: [1200, 1800, 900, 2200, 3100], // Valores de tu pantalla
        backgroundColor: [
          "#3b82f6", // Enero (Azul)
          "#10b981", // Febrero (Verde)
          "#f59e0b", // Marzo (Amarillo/Naranja)
          "#f43f5e", // Abril (Rojo/Salmón)
          "#a855f7", // Mayo (Morado)
        ],
        borderRadius: 4,
      },
    ],
  };

  // ==========================================
  // CONFIGURACIÓN GRÁFICO 2: PRODUCTOS (DONA)
  // ==========================================
  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top" as const,
        labels: {
          boxWidth: 15,
          padding: 15,
        },
      },
    },
    cutout: "70%", // 💡 Controla el grosor interno de la dona
  };

  const doughnutData = {
    labels: ["Laptop", "Mouse", "Teclado", "Monitor"],
    datasets: [
      {
        data: [35, 15, 20, 30], // Distribución porcentual o de unidades
        backgroundColor: [
          "#3b82f6", // Laptop (Azul)
          "#10b981", // Mouse (Verde)
          "#f59e0b", // Teclado (Naranja)
          "#a855f7", // Monitor (Morado)
        ],
        borderWidth: 2,
        borderColor: "#ffffff",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 space-y-6">
      
      {/* 📊 SECCIÓN DE TARJETAS INDICADORAS SUPERIORES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#3b82f6] text-white p-6 rounded-xl shadow-sm">
          <p className="text-sm font-medium opacity-90">Completed</p>
          <p className="text-4xl font-extrabold mt-1">120</p>
        </div>
        <div className="bg-[#f59e0b] text-white p-6 rounded-xl shadow-sm">
          <p className="text-sm font-medium opacity-90">Pending</p>
          <p className="text-4xl font-extrabold mt-1">45</p>
        </div>
        <div className="bg-[#f43f5e] text-white p-6 rounded-xl shadow-sm">
          <p className="text-sm font-medium opacity-90">Cancelled</p>
          <p className="text-4xl font-extrabold mt-1">10</p>
        </div>
      </div>

      {/* 📈 SECCIÓN DE CUADROS ESTADÍSTICOS (ORGANIZACIÓN GRID) */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        
        {/* Panel Izquierdo: Gráfico de Barras */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Ventas mensuales</h3>
          <div className="h-72 w-full">
            <Bar options={barOptions} data={barData} />
          </div>
        </div>

        {/* Panel Derecho: Gráfico de Dona */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Productos más vendidos</h3>
          <div className="h-72 w-full flex items-center justify-center">
            <Doughnut options={doughnutOptions} data={doughnutData} />
          </div>
        </div>

      </div>

    </div>
  );
}
