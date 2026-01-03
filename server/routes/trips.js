const express = require("express");
const db = require("../db");

const router = express.Router();

const authenticateToken = require("../middleware/auth");

router.post("/", authenticateToken, (req, res) => {
  const { trip_name, start_date, end_date, description } = req.body;
  const user_id = req.user.id;

  db.query(
    "INSERT INTO trips (user_id, trip_name, start_date, end_date, description) VALUES (?, ?, ?, ?, ?)",
    [user_id, trip_name, start_date, end_date, description],
    (err) => {
      if (err) return res.status(400).json(err);
      res.json({ message: "Trip created successfully" });
    }
  );
});

router.get("/:userId", (req, res) => {
  db.query(
    "SELECT * FROM trips WHERE user_id = ?",
    [req.params.userId],
    (err, result) => {
      if (err) return res.status(400).json(err);
      res.json(result);
    }
  );
});

module.exports = router;
