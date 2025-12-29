import express from "express";
import mysql from "mysql2";
import cors from "cors";

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "12345",
  database: "homelydata",   // ✔ same as you said
});

db.connect((err) => {
  if (err) return console.log(err);
  return console.log("Database connected");
});

// ------------------ Signup ------------------
app.post("/api/register", (req, res) => {
  const { name, email, password } = req.body;

  // ✔ userinfo table
  db.query("SELECT * FROM userinfo WHERE email = ?", [email], (err, result) => {
    if (err) return res.status(500).send({ error: err });

    if (result.length > 0)
      return res.status(400).send({ message: "User already exists" });

    // ✔ userinfo table
    db.query(
      "INSERT INTO userinfo (name, email, password) VALUES (?, ?, ?)",
      [name, email, password],
      (err, result) => {
        if (err) return res.status(500).send({ error: err });
        res.send({ message: "Registration successful" });
      }
    );
  });
});

// ------------------ Login ------------------
app.post("/api/login", (req, res) => {
  const { identifier, password } = req.body;

  // ✔ userinfo table
  db.query(
    "SELECT * FROM userinfo WHERE email = ? OR name = ?",
    [identifier, identifier],
    (err, result) => {
      if (err) return res.status(500).send({ error: err });

      if (result.length === 0)
        return res.status(400).send({ message: "User not found" });

      if (result[0].password === password) {
        return res.send({ message: "Login successful" });
      }

      return res.status(401).send({ message: "Invalid credentials" });
    }
  );
});

// Default route
app.get("/", (req, res) => {
  res.send("home routes");
});

app.listen(port, () => {
  console.log("server is on");
});
