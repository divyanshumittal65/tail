const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
exports.signup = async (req, res) => {
  try {
    const {
      fullName,
      employeeId,
      email,
      password,
    } = req.body;

    // Validation
    if (
      !fullName ||
      !employeeId ||
      !email ||
      !password
    ) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // Check existing user
    const [existingUser] = await db.query(
      `
      SELECT *
      FROM users
      WHERE email = ?
         OR employee_id = ?
      `,
      [email, employeeId]
    );

if (existingUser.length > 0) {
  return res.status(400).json({
    message:
      "Email or Employee ID already exists",
  });
}

// Hash password
const hashedPassword =
  await bcrypt.hash(password, 10);

// Save user
await db.query(
  `
  INSERT INTO users
  (
    employee_id,
    full_name,
    email,
    password
  )
  VALUES (?, ?, ?, ?)
  `,
  [
    employeeId,
    fullName,
    email,
    hashedPassword,
  ]
);

res.status(201).json({
  message: "User registered successfully",
});

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};
exports.login = async (req, res) => {
  try {
    const {
      email,
      password,
    } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password required",
      });
    }

    const [users] = await db.query(
      `
      SELECT *
      FROM users
      WHERE email = ?
      `,
      [email]
    );

    if (users.length === 0) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    const user = users[0];

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        employeeId: user.employee_id,
        email: user.email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.json({
      token,
      user: {
        id: user.id,
        employeeId: user.employee_id,
        fullName: user.full_name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};