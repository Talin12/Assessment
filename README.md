# TaskFlow — Task Management System

A full-stack task management application built with **Django REST Framework**, **PostgreSQL**, and **Next.js 15**.

## Tech Stack

| Layer    | Technology                                              |
| -------- | ------------------------------------------------------- |
| Frontend | Next.js 15 (App Router), TypeScript, Tailwind CSS       |
| Backend  | Django, Django REST Framework                           |
| Database | PostgreSQL                                              |
| Auth     | JWT with hashed passwords                               |

## Project Structure

```
.
├── backend/
│   ├── config/             # Django project: settings, URLs, WSGI/ASGI
│   │   └── settings/       # base / development / production
│   ├── apps/
│   │   ├── core/           # Shared base models, health check
│   │   ├── users/          # Custom email-based User model
│   │   └── tasks/          # Task domain model
│   ├── manage.py
│   └── requirements.txt
└── frontend/
    └── src/
        ├── app/            # Next.js App Router pages
        └── lib/            # API client & utilities
```

## Getting Started

### Prerequisites

- Python 3.12+
- Node.js 20+
- PostgreSQL 14+

### Backend

```bash
createdb task_management
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # then edit values
python manage.py migrate
python manage.py runserver 8080
```

The API listens on `http://localhost:8080`. Health check: `GET /api/health/`.

### Frontend

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

The app runs at `http://localhost:3000`.
