"use client";

import Info from "@/app/components/Info";
import { Employee } from "@/app/data/employee";
import { useState } from "react";
// import Info from "./components/Info";
// import { Employee } from "@/data/employee";

export default function EmployeeDetails({ employee }: { employee: Employee }) {

  const [tab, setTab] = useState("personal");

  return (
    <div className="p-6">

      <h2 className="text-xl font-semibold">
        {employee.name}
      </h2>

      <p className="text-gray-500 mb-4">
        {employee.jobTitle}
      </p>

      {/* Tabs */}

      <div className="flex gap-6 border-b mb-6">

        <button
          onClick={() => setTab("personal")}
          className={tab === "personal" ? "font-semibold" : ""}
        >
          Personal Info
        </button>

        <button
          onClick={() => setTab("employment")}
          className={tab === "employment" ? "font-semibold" : ""}
        >
          Employment Info
        </button>

      </div>

      {/* Conditional Rendering */}

      {tab === "personal" && (
        <div className="grid grid-cols-2 gap-6">

          <Info label="Email" value={employee.email} />
          <Info label="Phone" value={employee.phone} />
          <Info label="Address" value={employee.address} />

        </div>
      )}

      {tab === "employment" && (
        <div className="grid grid-cols-2 gap-6">

          <Info label="Department" value={employee.department} />
          <Info label="Start Date" value={employee.startDate} />

        </div>
      )}

    </div>
  );
}