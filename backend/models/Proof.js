const mongoose = require("mongoose");

const proofSchema = new mongoose.Schema({
  statementId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "FinancialStatement",
  },

  proofType: {
    type: String,
    required: true,
  },

  proofHash: {
    type: String,
    required: true,
  },

  verificationStatus: {
    type: Boolean,
    default: false,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Proof", proofSchema);