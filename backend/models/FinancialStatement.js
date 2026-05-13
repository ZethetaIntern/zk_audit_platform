const mongoose = require("mongoose");

const financialStatementSchema = new mongoose.Schema({
  companyName: {
    type: String,
    required: true,
  },

  assets: {
    type: Number,
    required: true,
  },

  liabilities: {
    type: Number,
    required: true,
  },

  revenue: {
    type: Number,
    required: true,
  },

  expenses: {
    type: Number,
    required: true,
  },

  uploadedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model(
  "FinancialStatement",
  financialStatementSchema
);