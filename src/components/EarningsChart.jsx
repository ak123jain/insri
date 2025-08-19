 import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

// Chart.js ko register karna zaroori hai
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const EarningsChart = () => {
  // Dummy data
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Yearly",
        data: [100, 500, 2000, 10000, 20000, 30000],
        borderColor: "rgb(37, 99, 235)", // Tailwind blue-600
        backgroundColor: "rgba(37, 99, 235, 0.5)",
        tension: 0.4,
      },
      {
        label: "Monthly",
        data: [50, 100, 500, 1000, 1500, 2180],
        borderColor: "rgb(34, 197, 94)", // Tailwind green-500
        backgroundColor: "rgba(34, 197, 94, 0.5)",
        tension: 0.4,
      },
      {
        label: "Weekly",
        data: [10, 20, 100, 400, 700, 980],
        borderColor: "rgb(156, 163, 175)", // Tailwind gray-400
        backgroundColor: "rgba(156, 163, 175, 0.5)",
        tension: 0.4,
      },
    ],
  };

  // Options for chart
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
        labels: {
          usePointStyle: true,
        },
      },
      title: {
        display: true,
        text: "Total Earnings",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function (value) {
            return value >= 1000 ? value / 1000 + "K" : value;
          },
        },
      },
    },
  };

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <Line data={data} options={options} />
    </div>
  );
};

export default EarningsChart;
