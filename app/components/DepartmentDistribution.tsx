"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Engineering", value: 85 },
  { name: "Sales", value: 52 },
  { name: "Marketing", value: 38 },
  { name: "Product", value: 28 },
  { name: "HR", value: 15 },
  { name: "Finance", value: 12 },
  { name: "Other", value: 17 },
];

const COLORS = [
  "#3B82F6",
  "#10B981",
  "#F59E0B",
  "#8B5CF6",
  "#EC4899",
  "#14B8A6",
  "#6B7280",
];

export default function DepartmentDistribution() {
  return (
    <div className="bg-white p-5 rounded-xl border">
      <h3 className="font-semibold">Department Distribution</h3>
      <p className="text-sm text-gray-500 mb-4">
        Current workforce breakdown
      </p>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              outerRadius={90}
              label
            >
              {data.map((_, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}