import React from "react";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Title,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend, Title);

interface ComparisonPieChartProps {
  income: number;
  expense: number;
}

const ComparisonPieChart: React.FC<ComparisonPieChartProps> = ({ income, expense }) => {
  const data = {
    labels: ["Incomes", "Expenses"],
    datasets: [
      {
        data: [income, expense],
        backgroundColor: ["#f97316", "#9333ea"],
        borderWidth: 2,
        borderColor: "#fff",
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
          font: { size: 14 },
        },
      },
      title: {
        display: true,
        text: "Expense and Incomes Balance",
        color: "#f97316",
        font: { size: 18, weight: "bold" as const },
      },
    },
  };

  return (
    <div className="p-6 rounded shadow-2xl text-center h-[400px]">
      <Pie data={data} options={options} />
    </div>
  );
};

export default ComparisonPieChart;
