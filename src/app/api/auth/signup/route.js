import db from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(request) {
  try {
    const {
      fullName,
      email,
      password,
    } = await request.json();

    const [existingUser] = await db.query(
      `
      SELECT *
      FROM users
      WHERE email = ?
      `,
      [email]
    );

    if (existingUser.length > 0) {
      return Response.json(
        {
          message: "Email already exists",
        },
        {
          status: 400,
        }
      );
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    await db.query(
      `
      INSERT INTO users
      (
        full_name,
        email,
        password
      )
      VALUES (?, ?, ?)
      `,
      [
        fullName,
        email,
        hashedPassword,
      ]
    );

    return Response.json({
      message:
        "User registered successfully",
    });

  } catch (error) {
    return Response.json(
      {
        message: error.message,
      },
      {
        status: 500,
      }
    );
  }
}