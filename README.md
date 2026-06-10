# TaskFlow — Task Management System

A full-stack task management application built with **Go (Gin)**, **PostgreSQL**, and **Next.js 15**.

## Tech Stack

| Layer    | Technology                                              |
| -------- | ------------------------------------------------------- |
| Frontend | Next.js 15 (App Router), TypeScript, Tailwind CSS       |
| Backend  | Go, Gin, pgx                                            |
| Database | PostgreSQL                                              |
| Auth     | JWT with bcrypt password hashing                        |

## Project Structure

```
.
├── backend/
│   ├── cmd/api/            # Application entry point
│   ├── internal/
│   │   ├── config/         # Environment configuration
│   │   ├── database/       # PostgreSQL connection pool
│   │   ├── handlers/       # HTTP handlers
│   │   └── router/         # Route registration & middleware
│   ├── migrations/         # SQL migrations (up/down)
│   └── Makefile
└── frontend/
    └── src/
        ├── app/            # Next.js App Router pages
        └── lib/            # API client & utilities
```

## Getting Started

### Prerequisites

- Go 1.22+
- Node.js 20+
- PostgreSQL 14+

### Database

```bash
createdb task_management
cd backend
make migrate-up
```

### Backend

```bash
cd backend
cp .env.example .env   # then edit values
go run ./cmd/api
```

The API listens on `http://localhost:8080`. Health check: `GET /api/v1/health`.

### Frontend

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

The app runs at `http://localhost:3000`.
