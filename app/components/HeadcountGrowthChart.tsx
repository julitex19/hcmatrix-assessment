"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Aug", employees: 210 },
  { month: "Sep", employees: 218 },
  { month: "Oct", employees: 223 },
  { month: "Nov", employees: 230 },
  { month: "Dec", employees: 234 },
  { month: "Jan", employees: 238 },
  { month: "Feb", employees: 245 },
];

export default function HeadcountGrowthChart() {
  return (
    <div className="bg-white p-5 rounded-xl border">
      <h3 className="font-semibold">Headcount Growth</h3>
      <p className="text-sm text-gray-500 mb-4">Last 7 months</p>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="employees"
              stroke="#3B82F6"
              strokeWidth={3}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}