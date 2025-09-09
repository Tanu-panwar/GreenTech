import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const stats = [
  { label: "Total Carbon Saved", value: "120kg" },
  { label: "Weekly Avg", value: "15kg" },
  { label: "Impact Score", value: "88/100" },
];

const weeklyData = [
  { day: "Mon", carbon: 12 },
  { day: "Tue", carbon: 14 },
  { day: "Wed", carbon: 10 },
  { day: "Thu", carbon: 16 },
  { day: "Fri", carbon: 18 },
  { day: "Sat", carbon: 11 },
  { day: "Sun", carbon: 15 },
];

const categoryData = [
  { name: "Transport", value: 40 },
  { name: "Food", value: 30 },
  { name: "Energy", value: 20 },
  { name: "Others", value: 10 },
];

const COLORS = ["#003e29", "#467061", "#00b37e", "#a1c2b5"];

// Dummy user data (frontend placeholder)
const dummyUser = {
  name: "Vansh Kumar",
  email: "vansh@example.com",
  location: "Muzaffarnagar",
  joined: "2025-09-08",
};

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-6 md:px-16 py-8">
      {/* Personal Info Section */}
      <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">
        <h2 className="text-2xl font-bold text-[#003e29]">Welcome, {dummyUser.name}</h2>
        <p className="text-gray-600">Email: {dummyUser.email}</p>
        <p className="text-gray-600">Location: {dummyUser.location}</p>
        <p className="text-gray-600">Member since: {new Date(dummyUser.joined).toLocaleDateString()}</p>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
        {stats.map((s, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition text-center">
            <h3 className="text-lg font-semibold text-gray-600">{s.label}</h3>
            <p className="mt-2 text-2xl font-bold text-[#467061]">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Line Chart */}
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-[#003e29] mb-4">Weekly Carbon Emissions</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={weeklyData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="carbon" stroke="#467061" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-[#003e29] mb-4">Carbon By Category</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                label
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mt-12 bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
        <h3 className="text-xl font-semibold text-[#003e29] mb-4">Recent Activities</h3>
        <ul className="space-y-2 text-gray-700">
          <li>🟢 Logged eco-friendly transport data - 15kg saved</li>
          <li>🟢 Added plant-based meals - 5kg saved</li>
          <li>🟢 Reduced energy consumption by switching to LED bulbs</li>
          <li>🟢 EcoSwap Marketplace purchase - 10kg saved</li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
