 import React from "react";

const CitiesCard = ({ className = "" }) => {
  const cities = [
    { name: "New York", value: 1200 },
    { name: "London", value: 950 },
    { name: "Mumbai", value: 870 },
    { name: "Delhi", value: 650 },
    { name: "Tokyo", value: 500 },
  ];

  // sabse bada value find karenge progress bar scale ke liye
  const maxValue = Math.max(...cities.map(c => c.value));

  return (
    <div className={`bg-white rounded-lg shadow p-4 h-full flex flex-col ${className}`}>
      <h2 className="text-lg font-semibold mb-4">Cities</h2>

      {/* Scrollable content if items are more */}
      <div className="space-y-4 flex-1 overflow-y-auto pr-2">
        {cities.map((city, i) => (
          <div key={i}>
            <div className="flex justify-between text-sm mb-1">
              <span>{city.name}</span>
              <span>{city.value}</span>
            </div>
            <div className="w-full bg-gray-200 h-2 rounded-full">
              <div
                className="bg-blue-500 h-2 rounded-full"
                style={{ width: `${(city.value / maxValue) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer button (optional) */}
      <button className="mt-4 w-full bg-blue-500 text-white rounded-lg py-2 hover:bg-blue-600">
        View More
      </button>
    </div>
  );
};

export default CitiesCard;
