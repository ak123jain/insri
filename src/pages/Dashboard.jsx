 

 

// import React from "react";
// import Navbar from "../components/Navbar";
// import StatsCard from "../components/StatsCard";
// import EarningsChart from "../components/EarningsChart";
// import DonutChart from "../components/DonutChart";
// import CitiesCard from "../components/CitiesCard";

// const Dashboard = () => {
//   return (
//     <div className="min-h-screen bg-blue-100">
//       {/* Navbar */}
//       <Navbar />

//       <div className="p-6 space-y-6">
//         {/* Row 1 + Row 2 wrapper */}
//         <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-6">
//           {/* Row 1 - 4 Stats Cards */}
//           <StatsCard
//             title="Total Companies"
//             value="2,365"
//             subtitle="Last month: 2050"
//             change="+20%"
//             color="blue"
//           />
//           <StatsCard
//             title="Total Package"
//             value="2,365"
//             subtitle="Last month: 2050"
//             change="+20%"
//             color="black"
//           />
//           <StatsCard
//             title="Total Revenue"
//             value="₹ 6,50,145"
//             subtitle="Last month: 2050"
//             change="+20%"
//             color="black"
//           />
//           <StatsCard
//             title="Total Cities"
//             value="2,365"
//             subtitle="Last month: 2050"
//             change="+20%"
//             color="black"
//           />

//           {/* CitiesCard spans Row 1 + Row 2 */}
//           <div className="md:col-span-1 md:row-span-2">
//             <CitiesCard className="h-full" />
//           </div>

//           {/* Row 2 - Earnings + Donut */}
//           <div className="md:col-span-2 bg-white rounded-lg shadow p-4 h-64">
//             <EarningsChart />
//           </div>
//           <div className="md:col-span-2 bg-white rounded-lg shadow p-4 h-64 flex items-center justify-center">
//             <DonutChart />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;

 
 import React from "react";
import StatsCard from "../components/StatsCard";
import EarningsChart from "../components/EarningsChart";
import DonutChart from "../components/DonutChart";
import CitiesCard from "../components/CitiesCard";

const Dashboard = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-6">
      {/* Row 1 - 4 Stats Cards */}
      <StatsCard title="Total Companies" value="2,365" subtitle="Last month: 2050" change="+20%" color="blue" />
      <StatsCard title="Total Package" value="2,365" subtitle="Last month: 2050" change="+20%" color="black" />
      <StatsCard title="Total Revenue" value="₹ 6,50,145" subtitle="Last month: 2050" change="+20%" color="black" />
      <StatsCard title="Total Cities" value="2,365" subtitle="Last month: 2050" change="+20%" color="black" />

      {/* CitiesCard spans Row 1 + Row 2 */}
      <div className="md:col-span-1 md:row-span-2">
        <CitiesCard className="h-full" />
      </div>

      {/* Row 2 - Earnings + Donut */}
      <div className="md:col-span-2 bg-white rounded-lg shadow p-4 h-64">
        <EarningsChart />
      </div>
      <div className="md:col-span-2 bg-white rounded-lg shadow p-4 h-64 flex items-center justify-center">
        <DonutChart />
      </div>
    </div>
  );
};

export default Dashboard;
