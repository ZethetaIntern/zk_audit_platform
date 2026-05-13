import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [formData, setFormData] = useState({
    companyName: "",
    assets: "",
    liabilities: "",
    revenue: "",
    expenses: "",
  });

  const [statements, setStatements] = useState([]);
  const [logs, setLogs] = useState([]);

  /* =====================================
     FETCH STATEMENTS
  ===================================== */

  const fetchStatements = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/statements"
      );

      setStatements(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  /* =====================================
     FETCH LOGS
  ===================================== */

  const fetchLogs = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/audit-logs"
      );

      setLogs(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchStatements();
    fetchLogs();
  }, []);

  /* =====================================
     HANDLE FORM
  ===================================== */

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  /* =====================================
     SUBMIT
  ===================================== */

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/statements/upload",
        formData
      );

      alert("✅ Statement Uploaded");

      setFormData({
        companyName: "",
        assets: "",
        liabilities: "",
        revenue: "",
        expenses: "",
      });

      fetchStatements();

    } catch (error) {
      console.log(error);
    }
  };

  /* =====================================
     PROOFS
  ===================================== */

  const generateProof = async (id) => {
    try {
      await axios.post(
        `http://localhost:5000/api/proofs/generate/${id}`
      );

      alert("✅ Balance Proof Generated");

      fetchLogs();

    } catch (error) {
      console.log(error);
    }
  };

  const generateRangeProof = async (id) => {
    try {
      await axios.post(
        `http://localhost:5000/api/proofs/range-proof/${id}`
      );

      alert("✅ Range Proof Generated");

      fetchLogs();

    } catch (error) {
      console.log(error);
    }
  };

  const generateComplianceProof = async (id) => {
    try {
      await axios.post(
        `http://localhost:5000/api/proofs/compliance-proof/${id}`
      );

      alert("✅ Compliance Proof Generated");

      fetchLogs();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      style={{
        background: "#0f172a",
        minHeight: "100vh",
        color: "white",
        padding: "30px",
        fontFamily: "Arial",
      }}
    >
      {/* HEADER */}

      <h1 style={{ fontSize: "40px" }}>
        🔐 ZK Audit Platform
      </h1>

      <p style={{ color: "#94a3b8" }}>
        Zero-Knowledge Financial Audit System
      </p>

      {/* METRICS */}

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "30px",
          marginBottom: "40px",
        }}
      >
        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
            width: "200px",
          }}
        >
          <h2>{statements.length}</h2>
          <p>Total Statements</p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
            width: "200px",
          }}
        >
          <h2>{logs.length}</h2>
          <p>Audit Events</p>
        </div>
      </div>

      {/* FORM */}

      <div
        style={{
          background: "#1e293b",
          padding: "25px",
          borderRadius: "12px",
          marginBottom: "40px",
        }}
      >
        <h2>Upload Financial Statement</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="companyName"
            placeholder="Company Name"
            value={formData.companyName}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="number"
            name="assets"
            placeholder="Assets"
            value={formData.assets}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="number"
            name="liabilities"
            placeholder="Liabilities"
            value={formData.liabilities}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="number"
            name="revenue"
            placeholder="Revenue"
            value={formData.revenue}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="number"
            name="expenses"
            placeholder="Expenses"
            value={formData.expenses}
            onChange={handleChange}
            style={inputStyle}
          />

          <button style={buttonStyle}>
            Upload Statement
          </button>
        </form>
      </div>

      {/* STATEMENTS */}

      <h2>Financial Statements</h2>

      {statements.map((statement) => (
        <div
          key={statement._id}
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
            marginBottom: "20px",
          }}
        >
          <h3>{statement.companyName}</h3>

          <p>Assets: ₹{statement.assets}</p>
          <p>Liabilities: ₹{statement.liabilities}</p>
          <p>Revenue: ₹{statement.revenue}</p>
          <p>Expenses: ₹{statement.expenses}</p>

          <div style={{ marginTop: "15px" }}>
            <button
              style={buttonStyle}
              onClick={() =>
                generateProof(statement._id)
              }
            >
              Balance Proof
            </button>

            <button
              style={{
                ...buttonStyle,
                marginLeft: "10px",
              }}
              onClick={() =>
                generateRangeProof(statement._id)
              }
            >
              Range Proof
            </button>

            <button
              style={{
                ...buttonStyle,
                marginLeft: "10px",
              }}
              onClick={() =>
                generateComplianceProof(statement._id)
              }
            >
              Compliance Proof
            </button>
          </div>
        </div>
      ))}

      {/* AUDIT LOGS */}

      <h2 style={{ marginTop: "50px" }}>
        Audit Trail
      </h2>

      {logs.map((log) => (
        <div
          key={log._id}
          style={{
            background: "#1e293b",
            padding: "15px",
            borderRadius: "10px",
            marginBottom: "15px",
          }}
        >
          <h4>{log.action}</h4>

          <p>{log.details}</p>

          <small style={{ color: "#94a3b8" }}>
            {new Date(log.timestamp).toLocaleString()}
          </small>
        </div>
      ))}
    </div>
  );
}

/* =====================================
   STYLES
===================================== */

const inputStyle = {
  display: "block",
  width: "300px",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "none",
};

const buttonStyle = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "10px 16px",
  borderRadius: "8px",
  cursor: "pointer",
};

export default App;