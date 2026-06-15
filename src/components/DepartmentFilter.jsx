export default function DepartmentFilter({
  departments,
  department,
  setDepartment,
}) {
  return (
    <select
      value={department}
      onChange={(e) => setDepartment(e.target.value)}
      className="border rounded-lg px-4 py-2 bg-green-950"
    >
      <option value="All">All Departments</option>

      {departments.map((dept) => (
        <option key={dept} value={dept}>
          {dept}
        </option>
      ))}
    </select>
  );
}