"use client";

import { useEffect, useMemo, useState } from "react";
import EmployeeCard from "@/components/EmployeeCard";
import SearchBar from "@/components/SearchBar";
import DepartmentFilter from "@/components/DepartmentFilter";
import Pagination from "@/components/Pagination";

export default function Home() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [department, setDepartment] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const employeesPerPage = 8;

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, department]);

  useEffect(() => {
    async function loadEmployees() {
      try {
        const response = await fetch("/api/employees");
        const data = await response.json();

        setEmployees(data);
      } catch (error) {
        console.error("Error fetching employees:", error);
      } finally {
        setLoading(false);
      }
    }

    loadEmployees();
  }, []);

  const departments = [
    ...new Set(
      employees
        .map((employee) => employee.department)
        .filter(Boolean)
    ),
  ];

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const fullName =
        `${employee.first_name || ""} ${employee.last_name || ""}`.toLowerCase();

      const matchesSearch =
        fullName.includes(searchTerm.toLowerCase());

      const matchesDepartment =
        department === "All" ||
        employee.department === department;

      return matchesSearch && matchesDepartment;
    });
  }, [employees, searchTerm, department]);

  const totalPages = Math.ceil(
    filteredEmployees.length / employeesPerPage
  );

  const startIndex =
    (currentPage - 1) * employeesPerPage;

  const paginatedEmployees = filteredEmployees.slice(
    startIndex,
    startIndex + employeesPerPage
  );

  if (loading) {
    return <h1 className="p-5">Loading...</h1>;
  }

  return (
    <main>
      <div className="flex justify-between shadow-lg p-8 mb-6">
        <h1 className="text-3xl font-bold mb-6">
          Employee Creation & Deletion
        </h1>

        <nav>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <SearchBar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />

            <DepartmentFilter
              departments={departments}
              department={department}
              setDepartment={setDepartment}
            />
          </div>
        </nav>
      </div>

      <div className="p-4">
        {filteredEmployees.length === 0 ? (
          <p className="text-center text-gray-500">
            No employees found.
          </p>
        ) : (
          <div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {paginatedEmployees.map((employee) => (
                <EmployeeCard
                  key={employee.id}
                  employee={employee}
                />
              ))}
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              setCurrentPage={setCurrentPage}
            />
          </div>
        )}
      </div>
    </main>
  );
}