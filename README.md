# Netflix‑style Streaming Application

This repository contains a full‑stack example implementation of a Netflix‑style streaming platform.

## Backend (Node/Express + TypeScript + Prisma)
- Health endpoint (`GET /health`)
- Items API (`GET /api/items`) – placeholder in‑memory data
- JWT authentication scaffold (can be extended)
- Dockerfile for containerised deployment

## Frontend (React + TypeScript)
- Simple UI to list items and view details
- Uses the backend API
- Dockerfile for containerised deployment

## Deployment
- Deploy to a VPS (`morphvm_se3e225a`) using Nginx as reverse proxy.
- Environment variables: `DATABASE_URL`, `JWT_SECRET`, `PORT`.

## Getting Started
```bash
# Clone the repo (already done)
cd netflix-app
# Backend
cd backend && npm install && npm run dev
# Frontend
cd ../frontend && npm install && npm start
```

