# 🛒 E-commerce Full-Stack Project

This is a **full-stack e-commerce project** built with:

- **Frontend**: Vue 3 + Vite + Bootstrap + ESLint + Prettier + Vitest
- **Backend**: Node.js + TypeScript + Express + Prisma ORM + Vitest
- **Database**: PostgreSQL (default in Docker) SQLite (dev local)
- **Testing**: Unit & Integration (Vitest)
- **Deployment**: Docker + docker-compose

---

## 🚀 Features

- User authentication (JWT + bcrypt)
- Products API (CRUD)
- Orders API (Authenticated checkout)
- Vue frontend with Bootstrap styling
- Vitest tests (unit + integration)
- Dockerized frontend + backend + PostgreSQL

## 🛠️ Runninng locally

### 1. Clone the repo
```bash
git clone https://github.com/StanlyParker/ecommerce-api.git
cd ecommerce-api

### 2. Run with Docker
docker-compose up --build
Frontend: http://localhost:3000
Backend API: http://localhost:4000

### 3. Run manually (dev mode)

Backend:
cd backend
pnpm install
pnpm prisma migrate dev
pnpm dev

Frontend:
cd frontend
pnpm install
pnpm dev





