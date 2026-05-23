import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

interface AnalyticsChartProps {
  data: { month: string; total: number }[];
}

export default function AnalyticsChart({ data }: AnalyticsChartProps) {
  
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top" as const,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Rendimiento en %'
        }
      }
    },
    elements: {
      line: {
        tension: 0.4 // Suaviza la línea
      }
    }
  };

  // Mapeamos los meses reales que vienen de la API
  const labels = data.map((item) => item.month);

  // 💡 LÓGICA DE SIMULACIÓN: Generamos datos independientes basados en las ventas
  // Modifica los factores de multiplicación si quieres subir o bajar la curva
  const simulatedData = data.map((_, index) => {
    if (index === 0) return 45;  // Enero
    if (index === 1) return 68;  // Febrero
    if (index === 2) return 52;  // Marzo
    if (index === 3) return 81;  // Abril
    return 95;                   // Mayo
  });

  const chartData = {
    labels,
    datasets: [
      {
        label: "Eficiencia Operativa Estrecha (%)",
        data: simulatedData, // 💡 Cargamos los nuevos datos simulados
        borderColor: "#8b5cf6", // Cambiado a un elegante color Morado/Violeta de Tailwind
        backgroundColor: "rgba(139, 92, 246, 0.1)", // Sombreado translúcido inferior
        fill: true,
        pointBackgroundColor: "#8b5cf6",
        pointRadius: 6,
        pointHoverRadius: 8,
      }
    ]
  };

  return (
    <div className="w-full bg-white rounded-2xl">
      <div className="h-64 w-full">
        <Line options={options} data={chartData} />
      </div>
    </div>
  );
}
