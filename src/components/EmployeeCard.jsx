import Link from "next/link";

export default function EmployeeCard({ employee }) {
  return (
    <Link href={`/employee/${employee.id}`}>
      <div className="bg-indigo-900 rounded-lg shadow p-4 cursor-pointer hover:shadow-xl transition">
        <div className="w-20 h-20 rounded-full mx-auto bg-gray-700 flex items-center justify-center text-2xl">
          {employee.first_name?.charAt(0)}
        </div>

        <h2 className="text-center font-semibold mt-3">
          {employee.first_name} {employee.last_name}
        </h2>

        <p className="text-center text-gray-300">
          {employee.department}
        </p>

        <p className="text-center text-sm">
          {employee.email}
        </p>
      </div>
    </Link>
  );
}