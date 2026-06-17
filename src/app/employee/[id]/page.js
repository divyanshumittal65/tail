import Link from "next/link";
import { notFound } from "next/navigation";

export default async function EmployeeProfile({ params }) {
  const { id } = await params;

  const response = await fetch(
    `http://localhost:3000/api/employees/${id}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    notFound();
  }

  const employee = await response.json();

  return (
    <main className="min-h-screen bg-slate-950/90 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-3xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl">
        
        <div className="bg-gradient-to-r from-slate-800 via-slate-900 to-slate-950 px-8 py-10 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-sky-300 hover:text-white"
          >
            ← Back to Directory
          </Link>

          <div className="mt-8 flex flex-col items-center gap-5">
            <div className="w-36 h-36 rounded-full bg-slate-700 flex items-center justify-center text-5xl font-bold text-white">
              {employee.first_name?.charAt(0)}
            </div>

            <div>
              <h1 className="text-4xl font-semibold text-white">
                {employee.first_name} {employee.last_name}
              </h1>

              <p className="mt-2 text-sm text-slate-300">
                {employee.designation} • {employee.department}
              </p>
            </div>
          </div>
        </div>

        <section className="px-8 py-10">
          <div className="grid gap-6 lg:grid-cols-2">

            <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
              <h2 className="text-lg font-semibold text-white">
                Contact Information
              </h2>

              <p className="mt-4 text-slate-300">
                <span className="font-medium text-white">
                  Email:
                </span>{" "}
                {employee.email}
              </p>

              <p className="mt-3 text-slate-300">
                <span className="font-medium text-white">
                  Phone:
                </span>{" "}
                {employee.phone}
              </p>

              <p className="mt-3 text-slate-300">
                <span className="font-medium text-white">
                  Address:
                </span>{" "}
                {employee.address}
              </p>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
              <h2 className="text-lg font-semibold text-white">
                Company Information
              </h2>

              <p className="mt-4 text-slate-300">
                <span className="font-medium text-white">
                  Company:
                </span>{" "}
                {employee.company_name}
              </p>

              <p className="mt-3 text-slate-300">
                <span className="font-medium text-white">
                  Department:
                </span>{" "}
                {employee.department}
              </p>

              <p className="mt-3 text-slate-300">
                <span className="font-medium text-white">
                  Designation:
                </span>{" "}
                {employee.designation}
              </p>

              <p className="mt-3 text-slate-300">
                <span className="font-medium text-white">
                  Employee ID:
                </span>{" "}
                {employee.employee_id}
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-lg font-semibold text-white">
              About Employee
            </h2>

            <p className="mt-4 text-slate-300 leading-7">
              {employee.first_name} {employee.last_name} works as a{" "}
              {employee.designation} in the {employee.department} department at{" "}
              {employee.company_name}. You can contact them at{" "}
              <span className="text-sky-300">
                {employee.email}
              </span>.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}