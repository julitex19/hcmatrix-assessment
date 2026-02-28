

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