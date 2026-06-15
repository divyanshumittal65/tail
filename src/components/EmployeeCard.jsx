import Link from "next/link";

export default function EmployeeCard({ employee }) {
  return (
    <Link href={`/employee/${employee.id}`}>
      <div className="bg-indigo-900 rounded-lg shadow p-4 cursor-pointer hover:shadow-xl transition">
        <img
          src={employee.image}
          alt={employee.firstName}
          className="w-20 h-20 rounded-full mx-auto"
        />

        <h2 className="text-center font-semibold mt-3">
          {employee.firstName} {employee.lastName}
        </h2>

        <p className="text-center text-gray-500">
          {employee.company.department}
        </p>

        <p className="text-center text-sm">
          {employee.email}
        </p>
      </div>
    </Link>
  );
}