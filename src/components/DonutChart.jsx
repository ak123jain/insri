 import React from "react";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const DonutChart = () => {
  const data = {
    labels: ["New Users", "Returning Users"],
    datasets: [
      {
        data: [65, 35],
        backgroundColor: ["#3b82f6", "#10b981"],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // 🔑 yeh sabse zaruri hai
    plugins: {
      legend: {
        position: "bottom",
      },
    },
  };

  return (
    <div className="w-full h-full flex items-center justify-center">
      {/* Fixed height + responsive chart */}
      <div className="h-56 w-56">
        <Doughnut data={data} options={options} />
      </div>
    </div>
  );
};

export default DonutChart;
