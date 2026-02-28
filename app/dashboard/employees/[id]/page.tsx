// import { employees } from "@/app/data/employee";
// import Link from "next/link";
// import { notFound } from "next/navigation";

// export default function EmployeeDetails({
//   params,
// }: {
//   params: { id: string };
// }) {
//   const employee = employees.find(
//     (e) => e.id === params.id
//   );

//   if (!employee) return notFound();

//   return (
//     <div className="p-6">
//       <Link
//         href="/dashboard/employees"
//         className="mb-4 inline-block text-sm text-gray-500 hover:underline"
//       >
//         ← Back to Employees
//       </Link>

//       <div className="mb-6 flex items-center gap-4">
//         <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-200">
//           👤
//         </div>
//         <div>
//           <h2 className="text-lg font-semibold">
//             {employee.name}
//           </h2>
//           <p className="text-sm text-gray-500">
//             {employee.jobTitle}
//           </p>
//         </div>
//       </div>

//       {/* Personal Info */}
//       <section className="mb-8">
//         <h3 className="mb-4 font-semibold">
//           Personal Information
//         </h3>

//         <div className="grid grid-cols-2 gap-6 text-sm">
//           <Info label="Email" value={employee.email} />
//           <Info label="Phone" value={employee.phone} />
//           <Info label="Date of Birth" value={employee.dob} />
//           <Info label="Address" value={employee.address} />
//         </div>
//       </section>

//       {/* Employment Info */}
//       <section>
//         <h3 className="mb-4 font-semibold">
//           Employment Details
//         </h3>

//         <div className="grid grid-cols-3 gap-6 text-sm">
//           <Info label="Department" value={employee.department} />
//           <Info label="Type" value={employee.type} />
//           <Info label="Start Date" value={employee.startDate} />
//         </div>
//       </section>
//     </div>
//   );
// }

// function Info({
//   label,
//   value,
// }: {
//   label: string;
//   value: string;
// }) {
//   return (
//     <div>
//       <p className="text-gray-500">{label}</p>
//       <p className="font-medium">{value}</p>
//     </div>
//   );
// }


// import { employees } from "@/data/employee";
// import EmployeeDetails from "../EmployeeDetails";
import { employees } from "@/app/data/employee";
import { notFound } from "next/navigation";
import EmployeeDetails from "../EmployeeDetails";

export default function Page({ params }: { params: { id: string } }) {

  const employee = employees.find(
    (e) => e.id === params.id
  );

  if (!employee) return notFound();

  return (
    <EmployeeDetails employee={employee} />
  );
}