"use client";

import { employees } from "@/app/data/employee";
import { useRouter } from "next/navigation";
// import { employees } from "@/data/employee";

export default function EmployeesTable() {

  const router = useRouter();

  return (
    <div className="bg-white rounded-xl border overflow-hidden">

      <table className="w-full">

        <thead className="bg-gray-50">
          <tr>
            <th className="p-4 text-left">Name</th>
            <th className="p-4 text-left">Role</th>
            <th className="p-4 text-left">Department</th>
            <th className="p-4 text-left">Status</th>
          </tr>
        </thead>

        <tbody>

          {employees.map((employee) => (

            <tr
              key={employee.id}
              onClick={() =>
                router.push(`/dashboard/employees/${employee.id}`)
              }
              className="border-t hover:bg-gray-50 cursor-pointer"
            >

              <td className="p-4 font-medium">
                {employee.name}
              </td>

              <td className="p-4">
                {employee.jobTitle}
              </td>

              <td className="p-4">
                {employee.department}
              </td>

              <td className="p-4">
                <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs">
                  {employee.status}
                </span>
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}