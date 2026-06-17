import db from "@/lib/db";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(request) {
  try {
    const {
      email,
      password,
    } = await request.json();

    const [users] = await db.query(
      `
      SELECT *
      FROM users
      WHERE email = ?
      `,
      [email]
    );

    if (users.length === 0) {
      return Response.json(
        {
          message:
            "Invalid credentials",
        },
        {
          status: 400,
        }
      );
    }

    const user = users[0];

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {
      return Response.json(
        {
          message:
            "Invalid credentials",
        },
        {
          status: 400,
        }
      );
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    return Response.json({
      token,
      user: {
        id: user.id,
        employeeId:
          user.employee_id,
        fullName:
          user.full_name,
        email:
          user.email,
      },
    });

  } catch (error) {
    return Response.json(
      {
        message:
          error.message,
      },
      {
        status: 500,
      }
    );
  }
}