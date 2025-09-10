import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Title,
} from "chart.js";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Title
);

interface EvolutionData {
  date: string;
  income: number;
  expense: number;
}

interface EvolutionLineChartProps {
  data: EvolutionData[];
}

const EvolutionLineChart: React.FC<EvolutionLineChartProps> = ({ data }) => {
  const chartData = {
    labels: data.map((d) => d.date),
    datasets: [
      {
        label: "Income",
        data: data.map((d) => d.income),
        borderColor: "#f97316",
        backgroundColor: "rgba(249, 115, 22, 0.3)",
        tension: 0.3,
      },
      {
        label: "Expense",
        data: data.map((d) => d.expense),
        borderColor: "#9333ea",
        backgroundColor: "rgba(147, 51, 234, 0.3)",
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false as const,
    plugins: {
      legend: {
        labels: {
          color: "#afaeae",
        },
      },
      title: {
        display: true,
        text: "Month Evolution",
        color: "#f97316",
        font: {
          size: 18,
          weight: "bold" as const,
        },
      },
    },
    scales: {
      x: {
        ticks: { color: "#afaeae" },
        grid: { color: "#afaeae" },
      },
      y: {
        ticks: { color: "#afaeae" },
        grid: { color: "#afaeae" },
      },
    },
  };

  return (
    <div className=" p-6 rounded shadow-2xl text-center h-[400px]">

      <Line data={chartData} options={options} />
    </div>
  );
};

export default EvolutionLineChart;
