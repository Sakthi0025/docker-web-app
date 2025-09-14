const express = require("express");
const { Pool } = require("pg");

const app = express();
const port = 3000;

const pool = new Pool({
  user: "postgres",
  host: "db",
  database: "postgres",
  password: "postgres",
  port: 5432,
});

app.get("/health", (req, res) => res.send("App is running ✅"));

app.get("/users", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW() as time");
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.listen(port, "0.0.0.0", () => {
  console.log(`App running on port ${port}`);
});
