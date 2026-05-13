const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

/* ================================
   DB CONNECTION
================================ */

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log(err));

/* ================================
   ROUTES
================================ */

const statementRoutes = require("./routes/statementRoutes");
const proofRoutes = require("./routes/proofRoutes");
const auditRoutes = require("./routes/auditRoutes");

app.use("/api/statements", statementRoutes);
app.use("/api/proofs", proofRoutes);
app.use("/api/audit-logs", auditRoutes);


/* ================================
   TEST ROUTE
================================ */

app.get("/", (req, res) => {
  res.send("ZK Audit Platform Backend Running");
});


/* ================================
   SERVER
================================ */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});