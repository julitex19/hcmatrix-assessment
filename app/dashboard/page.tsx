import ActionItems from "../components/ActionItems";
import AttendanceCard from "../components/AttendanceCard";
import DashboardLayout from "../components/DashboardLayout";
import DepartmentDistribution from "../components/DepartmentDistribution";
import HeadcountGrowthChart from "../components/HeadcountGrowthChart";
import StatCard from "../components/StatCard";
import UpcomingEvents from "../components/UpcomingEvents";


export default function DashboardPage() {
  return (
    <div>
      {/* Heading */}
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="text-gray-500 mb-6">
        Welcome back! Here's what's happening with your organization.
      </p>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <StatCard title="Total Employees" value={247} note="+12% from last month" noteColor="success" />
        <StatCard title="New Hires This Month" value={8} note="5 more next week" />
        <StatCard title="Upcoming Events" value={5} note="Birthdays & anniversaries" />
        <StatCard title="Open Positions" value={12} note="Across 6 departments" />
      </div>

      {/* Attendance + Action Items */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AttendanceCard />
        <ActionItems />
      </div>

      {/* Analytics Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <HeadcountGrowthChart />
        <DepartmentDistribution />
      </div>

      {/* Upcoming Events */}
      <div className="mt-6">
        <UpcomingEvents />
      </div>
    </div>
  );
}