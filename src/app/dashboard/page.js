"use client";

import Link from "next/link";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import LogoutButton from "@/components/auth/LogoutButton";

export default function Dashboard() {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-slate-100 p-8">
        <div className="max-w-6xl mx-auto">

          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

              <div>
                <h1 className="text-4xl font-bold text-slate-800">
                  Employee Dashboard
                </h1>

                <p className="text-slate-500 mt-2">
                  Manage employees from one place
                </p>
              </div>

              <div className="flex gap-3">
                <Link
                  href="/dashboard/create-employee"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-medium"
                >
                  Create Employee
                </Link>

                <LogoutButton />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-8">

            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-lg font-semibold text-slate-700">
                Employee Management
              </h2>

              <p className="text-slate-500 mt-2">
                Create and manage employee records.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-lg font-semibold text-slate-700">
                Employee Directory
              </h2>

              <p className="text-slate-500 mt-2">
                Browse all employees in the organization.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-lg font-semibold text-slate-700">
                Authentication
              </h2>

              <p className="text-slate-500 mt-2">
                Manage secure login and user accounts.
              </p>
            </div>

          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}