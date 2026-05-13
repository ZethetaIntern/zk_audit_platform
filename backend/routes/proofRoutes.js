const express = require("express");
const crypto = require("crypto");

const router = express.Router();

const FinancialStatement = require("../models/FinancialStatement");
const Proof = require("../models/Proof");
const AuditLog = require("../models/AuditLog");

/* =====================================
   GENERATE BALANCE PROOF
===================================== */

router.post("/generate/:id", async (req, res) => {
  try {
    const statement = await FinancialStatement.findById(req.params.id);

    if (!statement) {
      return res.status(404).json({
        message: "Financial statement not found",
      });
    }

    /* =====================================
       SIMULATED PROOF GENERATION
    ===================================== */

    const proofData = {
      assets: statement.assets,
      liabilities: statement.liabilities,
      revenue: statement.revenue,
    };

    const proofHash = crypto
      .createHash("sha256")
      .update(JSON.stringify(proofData))
      .digest("hex");

    /* =====================================
       VERIFY CONDITION
    ===================================== */

    const isValid =
      statement.assets >= statement.liabilities;

    const proof = new Proof({
      statementId: statement._id,
      proofType: "Balance Verification",
      proofHash,
      verificationStatus: isValid,
    });

    await proof.save();

    /* =====================================
       AUDIT LOG
    ===================================== */

    await AuditLog.create({
      action: "Balance Proof Generated",
      details: `Proof generated for ${statement.companyName}`,
    });

    res.json({
      message: "Proof generated successfully",
      proof,
    });

  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

/* =====================================
   RANGE PROOF
===================================== */

router.post("/range-proof/:id", async (req, res) => {
  try {
    const statement = await FinancialStatement.findById(req.params.id);

    if (!statement) {
      return res.status(404).json({
        message: "Statement not found",
      });
    }

    /* =====================================
       CHECK RANGE CONDITION
    ===================================== */

    const threshold = 500000;

    const isAboveThreshold =
      statement.revenue >= threshold;

    /* =====================================
       GENERATE HASH
    ===================================== */

    const proofHash = crypto
      .createHash("sha256")
      .update(
        JSON.stringify({
          revenue: statement.revenue,
          threshold,
        })
      )
      .digest("hex");

    const proof = new Proof({
      statementId: statement._id,
      proofType: "Range Proof",
      proofHash,
      verificationStatus: isAboveThreshold,
    });

    await proof.save();

    /* =====================================
       AUDIT LOG
    ===================================== */

    await AuditLog.create({
      action: "Range Proof Generated",
      details: `Revenue threshold checked for ${statement.companyName}`,
    });

    res.json({
      message: "Range proof generated",
      proof,
    });

  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

/* =====================================
   COMPLIANCE PROOF
===================================== */

router.post("/compliance-proof/:id", async (req, res) => {
  try {
    const statement = await FinancialStatement.findById(req.params.id);

    if (!statement) {
      return res.status(404).json({
        message: "Statement not found",
      });
    }

    /* =====================================
       COMPLIANCE CHECK
    ===================================== */

    const debtRatio =
      statement.liabilities / statement.assets;

    const compliant = debtRatio < 0.6;

    /* =====================================
       HASH GENERATION
    ===================================== */

    const proofHash = crypto
      .createHash("sha256")
      .update(
        JSON.stringify({
          debtRatio,
        })
      )
      .digest("hex");

    const proof = new Proof({
      statementId: statement._id,
      proofType: "Compliance Proof",
      proofHash,
      verificationStatus: compliant,
    });

    await proof.save();

    /* =====================================
       AUDIT LOG
    ===================================== */

    await AuditLog.create({
      action: "Compliance Proof Generated",
      details: `Compliance verified for ${statement.companyName}`,
    });

    res.json({
      message: "Compliance proof generated",
      debtRatio,
      proof,
    });

  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

/* =====================================
   GET ALL PROOFS
===================================== */

router.get("/", async (req, res) => {
  try {
    const proofs = await Proof.find().populate("statementId");

    res.json(proofs);

  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

module.exports = router;