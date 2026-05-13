const express = require("express");
const router = express.Router();

const FinancialStatement = require("../models/FinancialStatement");

/* ================================
   CREATE STATEMENT
================================ */

router.post("/upload", async (req, res) => {
  try {
    const statement = new FinancialStatement(req.body);

    await statement.save();

    res.status(201).json({
      message: "Financial statement uploaded successfully",
      statement,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

/* ================================
   GET ALL STATEMENTS
================================ */

router.get("/", async (req, res) => {
  try {
    const statements = await FinancialStatement.find();

    res.json(statements);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

module.exports = router;