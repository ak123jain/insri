import React from "react";

const StatsCard = ({ title, value, subtitle, change, color }) => {
  // Background color conditionally set karenge
  const bg =
    color === "blue"
      ? "bg-blue-500 text-white"
      : "bg-black text-white";

  return (
    <div className={`${bg} rounded-lg p-4 shadow`}>
      {/* Title */}
      <h4 className="text-sm opacity-80">{title}</h4>

      {/* Main Value */}
      <p className="text-2xl font-bold">{value}</p>

      {/* Subtitle */}
      <p className="text-xs opacity-75">{subtitle}</p>

      {/* Change Indicator */}
      <p className="text-xs font-medium text-green-400">{change}</p>
    </div>
  );
};

export default StatsCard;
