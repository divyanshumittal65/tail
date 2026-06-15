const BASE_URL = "https://dummyjson.com/users";

export async function getEmployees() {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch employees");
  }

  return response.json();
}
export async function getEmployeeById(id) {
  const response = await fetch(
    `https://dummyjson.com/users/${id}`
  );

  if (!response.ok) {
    throw new Error("Employee not found");
  }

  return response.json();
}