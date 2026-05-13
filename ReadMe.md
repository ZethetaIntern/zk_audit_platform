# ZK Audit Platform

A Zero-Knowledge Proof based financial audit platform built using MERN Stack.

## Features

- Financial statement upload
- Zero-knowledge balance verification
- Range proof generation
- Compliance proof generation
- Audit trail logging
- Proof verification workflows
- React dashboard interface

## Tech Stack

Frontend:
- React
- Axios

Backend:
- Node.js
- Express.js
- MongoDB
- Mongoose

Security:
- SHA-256 proof hashing
- Verification workflows
- Audit logs

## APIs

### Statements
- POST /api/statements/upload
- GET /api/statements

### Proofs
- POST /api/proofs/generate/:id
- POST /api/proofs/range-proof/:id
- POST /api/proofs/compliance-proof/:id
- GET /api/proofs

### Audit Logs
- GET /api/audit-logs

## Setup

### Backend

```bash
cd backend
npm install
node server.js