// import { employees } from "@/app/data/employee";
// import { EmployeesTable } from "./EmployeesTable";
// import { UserPlus } from "lucide-react";


// export default function EmployeesPage() {
//   return (
//     <div className="p-6">
//       <div className="flex items-center justify-between">
//         <div><h1 className="text-2xl font-bold">Employees</h1>
//           <p className="text-gray-500 mb-6">
//             Manage and view your organization's workforce
//           </p></div>

//         <button className="rounded-md bg-blue-600 font-bold px-4 py-2 text-sm text-white flex gap-2 items-center">
//           <UserPlus />
//           Add New Employee
//         </button>
//       </div>

//       <EmployeesTable data={employees} />
//     </div>
//   );
// }


import EmployeesTable from "./EmployeesTable";

export default function EmployeesPage() {

  return (
    <div className="p-6">

      <h1 className="text-2xl font-semibold mb-6">
        Employees
      </h1>

      <EmployeesTable />

    </div>
  );
}