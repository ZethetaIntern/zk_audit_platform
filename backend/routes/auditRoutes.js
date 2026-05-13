const express = require("express");

const router = express.Router();

const AuditLog = require("../models/AuditLog");

/* =====================================
   GET AUDIT LOGS
===================================== */

router.get("/", async (req, res) => {
  try {
    const logs = await AuditLog.find().sort({
      timestamp: -1,
    });

    res.json(logs);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

module.exports = router;