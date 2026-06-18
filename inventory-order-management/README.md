# StockLedger — Inventory & Order Management System

A production-ready, fully containerized Inventory & Order Management System for tracking products, customers, and orders, with automatic stock control.

**Stack:** FastAPI · SQLAlchemy · Alembic · PostgreSQL · React (Vite) · Tailwind CSS · Docker Compose

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Folder Structure](#folder-structure)
- [Quick Start (Docker)](#quick-start-docker)
- [Environment Variables](#environment-variables)
- [Running Locally Without Docker](#running-locally-without-docker)
- [Database Migrations (Alembic)](#database-migrations-alembic)
- [API Endpoints](#api-endpoints)
- [Business Rules](#business-rules)
- [Screenshots](#screenshots)
- [Deployment](#deployment)

---

## Features

- **Products** — create, read, update, delete, search, and paginate; unique SKU enforcement; stock can never go negative.
- **Customers** — create, read, delete, search, and paginate; unique email enforcement.
- **Orders** — multi-product orders with automatic stock validation, automatic stock deduction, and backend-calculated totals. Deleting an order restores stock.
- **Dashboard** — total products, total customers, total orders, and a low-stock product list.
- **UX niceties** — loading spinners, toast notifications, confirmation dialogs before delete, and responsive layout for mobile/tablet/desktop.

---

## Tech Stack

| Layer            | Technology                                  |
|-------------------|---------------------------------------------|
| Backend            | Python 3.12, FastAPI, SQLAlchemy, Alembic, Pydantic |
| Database           | PostgreSQL 16                                |
| Frontend           | React 18, Vite, React Router, Axios, Tailwind CSS |
| Containerization   | Docker, Docker Compose                       |
| Deployment targets | Render (backend), Vercel (frontend)          |

---

## Folder Structure

```
inventory-order-management/
├── backend/
│   ├── app/
│   │   ├── main.py            # FastAPI app, CORS, error handlers
│   │   ├── database.py        # SQLAlchemy engine/session
│   │   ├── config.py          # Settings from environment variables
│   │   ├── models.py          # SQLAlchemy models (Product, Customer, Order, OrderItem)
│   │   ├── schemas.py         # Pydantic request/response schemas
│   │   ├── routers/
│   │   │   ├── products.py
│   │   │   ├── customers.py
│   │   │   ├── orders.py
│   │   │   └── dashboard.py
│   │   └── crud/
│   │       ├── products.py
│   │       ├── customers.py
│   │       └── orders.py      # Stock validation + deduction logic
│   ├── alembic/                # Migration environment + versions
│   ├── alembic.ini
│   ├── requirements.txt
│   ├── Dockerfile
│   ├── .dockerignore
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   ├── pages/               # Dashboard, Products, Customers, Orders, OrderDetails
│   │   ├── services/             # Axios API layer
│   │   ├── context/               # Toast notification context
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── Dockerfile
│   ├── .dockerignore
│   └── .env.example
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## Quick Start (Docker)

**Prerequisites:** Docker and Docker Compose installed.

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd inventory-order-management

# 2. Copy the root environment file (defaults work out of the box)
cp .env.example .env

# 3. Build and start all services
docker compose up --build
```

This starts three services:

| Service   | URL                          |
|-----------|-------------------------------|
| Frontend  | http://localhost:4173          |
| Backend   | http://localhost:8000          |
| Swagger   | http://localhost:8000/docs     |
| PostgreSQL| localhost:5432                  |

The backend container automatically runs `alembic upgrade head` before starting Uvicorn, so the schema is created on first boot — no manual migration step needed.

To stop everything:

```bash
docker compose down
```

To stop and wipe the database volume:

```bash
docker compose down -v
```

---

## Environment Variables

### Root `.env` (used by Docker Compose)

| Variable             | Description                              | Default                  |
|----------------------|--------------------------------------------|---------------------------|
| `POSTGRES_USER`       | PostgreSQL username                       | `postgres`                 |
| `POSTGRES_PASSWORD`   | PostgreSQL password                       | `postgres`                 |
| `POSTGRES_DB`         | PostgreSQL database name                  | `inventory_db`              |
| `CORS_ORIGINS`        | Comma-separated allowed frontend origins  | `http://localhost:5173,http://localhost:4173` |
| `ENVIRONMENT`         | `development` / `production`              | `development`               |
| `VITE_API_BASE_URL`   | Backend URL baked into the frontend build | `http://localhost:8000`     |

### `backend/.env.example`

```
DATABASE_URL=postgresql://postgres:postgres@postgres:5432/inventory_db
CORS_ORIGINS=http://localhost:5173,https://your-frontend.vercel.app
ENVIRONMENT=development
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=inventory_db
```

### `frontend/.env.example`

```
VITE_API_BASE_URL=http://localhost:8000
```

> Never commit a real `.env` file. Only `.env.example` files are tracked in version control.

---

## Running Locally Without Docker

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt

cp .env.example .env           # edit DATABASE_URL to point at your local Postgres
alembic upgrade head
uvicorn app.main:app --reload --port 8000
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend runs at `http://localhost:5173` and talks to the backend at the URL set in `VITE_API_BASE_URL`.

---

## Database Migrations (Alembic)

The initial schema migration is included at `backend/alembic/versions/0001_initial_schema.py`. To create a new migration after changing `models.py`:

```bash
cd backend
alembic revision --autogenerate -m "describe your change"
alembic upgrade head
```

---

## API Endpoints

Interactive Swagger documentation is always available at **`/docs`** once the backend is running.

### Products

| Method | Endpoint              | Description                          |
|--------|------------------------|----------------------------------------|
| POST   | `/products`             | Create a product                       |
| GET    | `/products`             | List products (`page`, `page_size`, `search`) |
| GET    | `/products/{id}`        | Get a single product                   |
| PUT    | `/products/{id}`        | Update a product                       |
| DELETE | `/products/{id}`        | Delete a product                       |

### Customers

| Method | Endpoint              | Description                          |
|--------|------------------------|----------------------------------------|
| POST   | `/customers`             | Create a customer                      |
| GET    | `/customers`             | List customers (`page`, `page_size`, `search`) |
| GET    | `/customers/{id}`        | Get a single customer                  |
| DELETE | `/customers/{id}`        | Delete a customer                      |

### Orders

| Method | Endpoint           | Description                                  |
|--------|---------------------|-------------------------------------------------|
| POST   | `/orders`             | Create an order (validates & deducts stock)     |
| GET    | `/orders`             | List orders (`page`, `page_size`)               |
| GET    | `/orders/{id}`        | Get order details with line items               |
| DELETE | `/orders/{id}`        | Cancel an order and restore stock                |

### Dashboard

| Method | Endpoint                  | Description                                  |
|--------|-----------------------------|--------------------------------------------------|
| GET    | `/dashboard/summary`         | Totals + low-stock products (`low_stock_threshold`) |

---

## Business Rules

- ✅ Product **SKU** must be unique (case-insensitive, stored uppercase).
- ✅ Customer **email** must be unique.
- ✅ Product **stock** can never go negative (DB-level `CHECK` constraint + application validation).
- ✅ Order creation **validates stock for every line item before committing anything**.
- ✅ Orders are **rejected with `409 Conflict`** if any requested quantity exceeds available stock.
- ✅ Successful orders **automatically reduce stock** for each product, inside a single DB transaction.
- ✅ **Total amount is always calculated server-side** from current product prices — never trusted from the client.
- ✅ Deleting an order **restores stock** for its items.
- ✅ Consistent JSON error responses for `400`, `404`, `409`, `422`, and `500`.

---

## Screenshots

> Add screenshots of the running application here before submission.

| Dashboard | Products | Orders |
|-----------|----------|--------|
| `screenshots/dashboard.png` | `screenshots/products.png` | `screenshots/orders.png` |

---

## Deployment

### Backend → Render

1. Push this repository to GitHub.
2. On Render, create a **New Web Service**, point it at the `backend/` directory (set the root directory to `backend`).
3. Render auto-detects the `Dockerfile`. Confirm the build/run commands are left as-is (the Dockerfile's `CMD` handles migrations + server start).
4. Add environment variables: `DATABASE_URL` (from a Render PostgreSQL instance), `CORS_ORIGINS` (your Vercel URL), `ENVIRONMENT=production`.
5. Deploy. Your API will be live at `https://<your-service>.onrender.com`, with Swagger at `/docs`.

### Database → Render PostgreSQL

1. Create a **New PostgreSQL** instance on Render.
2. Copy its **Internal Database URL** into the backend's `DATABASE_URL` environment variable.

### Frontend → Vercel

1. Import the repository into Vercel.
2. Set the **Root Directory** to `frontend`.
3. Framework preset: **Vite**.
4. Add environment variable `VITE_API_BASE_URL` = your Render backend URL (e.g. `https://your-service.onrender.com`).
5. Deploy. Vercel builds and serves the static site automatically.

### After Deployment

- Update the backend's `CORS_ORIGINS` to include your live Vercel URL.
- Verify `/docs` is reachable on the deployed backend.
- Verify the frontend successfully calls the backend (check the Dashboard loads data).

---

## Submission Checklist

- [ ] GitHub repository link
- [ ] Docker Hub image link for the backend image
- [ ] Live frontend deployment URL (Vercel)
- [ ] Live backend API URL (Render) with working `/docs`
