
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