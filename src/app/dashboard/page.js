"use client";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import LogoutButton from "@/components/auth/LogoutButton";

export default function Dashboard() {
  return (
    <ProtectedRoute>
      <div className="p-8">
        <h1 className="text-3xl font-bold">
          Employee Dashboard
        </h1>

        <LogoutButton />
      </div>
    </ProtectedRoute>
  );
}