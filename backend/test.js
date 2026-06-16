require("dotenv").config();

const db = require("./config/db");

async function testConnection() {
  try {
    const [rows] = await db.query(
      "SELECT DATABASE() AS db"
    );

    console.log(rows);
  } catch (error) {
    console.error(error);
  }
}

testConnection();