import { getEmployeeById } from "@/services/employeeApi";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function EmployeeProfile({ params }) {
  const { id } = await params;
  const employee = await getEmployeeById(id);

  if (!employee) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-950/90 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-3xl overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-900/95 shadow-2xl shadow-slate-950/40">
        <div className="bg-gradient-to-r from-slate-800 via-slate-900 to-slate-950 px-8 py-10 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-sky-300 hover:text-white transition-colors"
          >
            ← Back to Directory
          </Link>

          <div className="mt-8 flex flex-col items-center gap-5">
            <div className="rounded-full border-4 border-slate-700 bg-slate-950 p-1 shadow-xl shadow-slate-900/40">
              <img
                src={employee.image}
                alt={employee.firstName}
                className="w-36 h-36 rounded-full object-cover"
              />
            </div>

            <div>
              <h1 className="text-4xl font-semibold text-white">
                {employee.firstName} {employee.lastName}
              </h1>
              <p className="mt-2 text-sm text-slate-300">
                {employee.company.title} · {employee.company.department}
              </p>
            </div>
          </div>
        </div>

        <section className="px-8 py-10 sm:px-10 sm:py-12">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-slate-800/70 bg-slate-950/80 p-6 shadow-lg shadow-slate-950/20">
              <h2 className="text-lg font-semibold text-white">Contact</h2>
              <p className="mt-4 text-slate-300">
                <span className="font-medium text-slate-100">Email:</span> {employee.email}
              </p>
              <p className="mt-3 text-slate-300">
                <span className="font-medium text-slate-100">Phone:</span> {employee.phone}
              </p>
              <p className="mt-3 text-slate-300">
                <span className="font-medium text-slate-100">Address:</span> {employee.address.address}
              </p>
            </div>

            <div className="rounded-3xl border border-slate-800/70 bg-slate-950/80 p-6 shadow-lg shadow-slate-950/20">
              <h2 className="text-lg font-semibold text-white">Company Info</h2>
              <p className="mt-4 text-slate-300">
                <span className="font-medium text-slate-100">Company:</span> {employee.company.name}
              </p>
              <p className="mt-3 text-slate-300">
                <span className="font-medium text-slate-100">Department:</span> {employee.company.department}
              </p>
              <p className="mt-3 text-slate-300">
                <span className="font-medium text-slate-100">Designation:</span> {employee.company.title}
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-3xl border border-slate-800/70 bg-slate-950/80 p-6 shadow-lg shadow-slate-950/20">
            <h2 className="text-lg font-semibold text-white">About</h2>
            <p className="mt-4 text-slate-300 leading-7">
              {employee.firstName} is a valued member of the {employee.company.department} team at {employee.company.name}. They work as a {employee.company.title} and can be reached at <span className="text-sky-300">{employee.email}</span>.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}