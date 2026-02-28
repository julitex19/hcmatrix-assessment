"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Employees", href: "/dashboard/employees" },
    { name: "Time & Attendance", href: "/dashboard/attendance" },
    { name: "Recruitment", href: "/dashboard/recruitment" },
    { name: "Payroll", href: "/dashboard/payroll" },
    { name: "Calendar", href: "/dashboard/calendar" },
    { name: "Reports", href: "/dashboard/reports" },
    { name: "Documents", href: "/dashboard/documents" },
    { name: "Settings", href: "/dashboard/settings" },
  ];

  return (
    <aside className="w-full max-w-64 bg-white border-r p-6 hidden md:block flex-1 min-h-0 overflow-y-auto ">

      <div className="w-full flex flex-col justify-between gap-3">
        {/* Navigation */}
        <nav className="space-y-3">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`block w-full text-left px-4 py-2 rounded-lg transition ${isActive
                  ? "bg-blue-50 text-blue-600 font-medium"
                  : "text-gray-600 hover:bg-gray-100"
                  }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Help section */}
        <div className="mt-10 p-4 bg-blue-50 rounded-xl">
          <p className="font-medium">Need Help?</p>
          <p className="text-sm text-gray-500 mb-3">Contact HR support for assistance</p>
          <button className="w-full bg-white border py-2 rounded-lg text-sm hover:bg-gray-50">
            Contact Support
          </button>
        </div>
      </div>
    </aside>
  );
}