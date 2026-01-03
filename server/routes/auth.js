const express = require("express");
const bcrypt = require("bcrypt");
const db = require("../db");

const router = express.Router();

router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    db.query(
      "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
      [name, email, hashedPassword],
      (err, result) => {
        if (err) {
          if (err.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ message: "Email already exists" });
          }
          return res.status(500).json(err);
        }
        res.json({ message: "User registered successfully", userId: result.insertId });
      }
    );
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (err, result) => {
      if (err) return res.status(500).json(err);
      if (result.length === 0)
        return res.status(404).json({ message: "User not found" });

      const user = result[0];
      const isValid = await bcrypt.compare(password, user.password_hash);

      if (!isValid)
        return res.status(401).json({ message: "Invalid password" });

      const token = require("jsonwebtoken").sign(
        { id: user.id },
        "secret_key_change_me", // TODO: Move to .env
        { expiresIn: "1d" }
      );

      res.json({ message: "Login successful", token, user: { id: user.id, name: user.name, email: user.email } });
    }
  );
});

module.exports = router;
