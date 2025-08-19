import React from "react";

const CompaniesTable = () => {
  const companies = [
    {
      name: "Facebook",
      id: "TFD00001",
      location: "London, England",
      duration: "Monthly",
      plan: "Enterprise",
      employees: 168,
      status: "Active",
    },
    {
      name: "Amazon",
      id: "TFD00002",
      location: "New Delhi, India",
      duration: "Annually",
      plan: "Business",
      employees: 27,
      status: "Inactive",
    },
    {
      name: "Flipkart",
      id: "TFD00003",
      location: "Mumbai, India",
      duration: "7 Days",
      plan: "Basic",
      employees: 7,
      status: "Active",
    },
  ];

  return (
    <div className="bg-white rounded-lg shadow p-4 overflow-x-auto">
      <h2 className="text-lg font-semibold mb-4">Total Companies</h2>
      <table className="w-full text-sm text-left">
        <thead className="border-b bg-gray-50">
          <tr>
            <th className="py-2 px-2">Company Name</th>
            <th className="px-2">Company ID</th>
            <th className="px-2">Location</th>
            <th className="px-2">Duration</th>
            <th className="px-2">Plan</th>
            <th className="px-2">Employees</th>
            <th className="px-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {companies.map((c, i) => (
            <tr key={i} className="border-b">
              <td className="py-2 px-2">{c.name}</td>
              <td className="px-2">{c.id}</td>
              <td className="px-2">{c.location}</td>
              <td className="px-2">{c.duration}</td>
              <td className="px-2">{c.plan}</td>
              <td className="px-2">{c.employees}</td>
              <td className="px-2">
                <span
                  className={`px-2 py-1 rounded text-xs ${
                    c.status === "Active"
                      ? "bg-green-100 text-green-600"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {c.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CompaniesTable;
