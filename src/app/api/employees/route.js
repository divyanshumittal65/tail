import db from "@/lib/db";

export async function GET() {
  try {
    const [rows] = await db.query(
      "SELECT * FROM employees"
    );

    return Response.json(rows);
  } catch (error) {
    return Response.json(
      {
        success: false,
        message: error.message,
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
const {
  first_name,
  last_name,
  email,
  phone,
  department,
  designation,
  company_name,
  address,
} = body;
const [lastEmployee] = await db.query(
  `
  SELECT employee_id
  FROM employees
  ORDER BY id DESC
  LIMIT 1
  `
);

let employee_id = "EMP001";

if (lastEmployee.length > 0) {
  const lastNumber = parseInt(
    lastEmployee[0].employee_id.replace("EMP", "")
  );

  employee_id = `EMP${String(
    lastNumber + 1
  ).padStart(3, "0")}`;
}
    const [result] = await db.query(
      `
      INSERT INTO employees
      (
        employee_id,
        first_name,
        last_name,
        email,
        phone,
        department,
        designation,
        company_name,
        address
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        employee_id,
        first_name,
        last_name,
        email,
        phone,
        department,
        designation,
        company_name,
        address,
      ]
    );

    return Response.json({
      success: true,
      id: result.insertId,
    });
  } catch (error) {
    return Response.json(
      {
        success: false,
        message: error.message,
      },
      {
        status: 500,
      }
    );
  }
}