import React from "react";

const StatisticsCard = () => {
  const stats = [
    {
      label: "Active Users",
      value: "12,450",
      change: "+12%",
      color: "text-green-500",
    },
    {
      label: "New Signups",
      value: "1,230",
      change: "+8%",
      color: "text-green-500",
    },
    {
      label: "Bounce Rate",
      value: "24%",
      change: "-4%",
      color: "text-red-500",
    },
    {
      label: "Avg. Session",
      value: "3m 45s",
      change: "+5%",
      color: "text-green-500",
    },
  ];

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h2 className="text-lg font-semibold mb-4">Statistics</h2>
      <div className="space-y-4">
        {stats.map((s, i) => (
          <div
            key={i}
            className="flex items-center justify-between text-sm"
          >
            <span className="font-medium">{s.label}</span>
            <div className="text-right">
              <p className="font-semibold">{s.value}</p>
              <p className={`text-xs ${s.color}`}>{s.change}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatisticsCard;
