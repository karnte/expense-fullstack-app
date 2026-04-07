# Expense Tracker

A full-stack personal finance app for tracking income and expenses, visualizing spending patterns, and monitoring savings over time.

## Features

- Log income and expenses with categories and dates
- Dashboard with charts (area, bar, pie, gauge)
- Daily / weekly / monthly time frame filtering
- JWT authentication with remember me support
- Real-time stats: income, expenses, savings rate

## Tech Stack

**Frontend**
- React 19 + Vite
- Tailwind CSS
- Recharts (data visualization)
- Axios, react-router-dom, lucide-react

**Backend**
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env   # fill in your values
node server.js
```

Backend runs on `http://localhost:5000`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

## Environment Variables

Copy `backend/.env.example` to `backend/.env` and fill in:

```
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/<dbname>
JWT_SECRET=your_jwt_secret_here
TOKEN_EXPIRES=7d
PORT=5000
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/user/register` | Sign up |
| POST | `/api/user/login` | Log in |
| GET | `/api/income/get` | Get all income |
| POST | `/api/income/add` | Add income |
| PUT | `/api/income/update/:id` | Update income |
| DELETE | `/api/income/delete/:id` | Delete income |
| GET | `/api/expense/get` | Get all expenses |
| POST | `/api/expense/add` | Add expense |
| PUT | `/api/expense/update/:id` | Update expense |
| DELETE | `/api/expense/delete/:id` | Delete expense |

All protected routes require: `Authorization: Bearer <token>`

## Project Structure

```
├── frontend/          # React + Vite app
│   └── src/
│       ├── components/  # Layout, Navbar, modals, charts
│       ├── pages/       # Dashboard
│       └── assets/      # Styles, colors, icons
└── backend/           # Express API
    ├── controller/    # Route handlers
    ├── models/        # Mongoose schemas
    ├── routes/        # Express routers
    ├── middlewares/   # Auth middleware
    └── config/        # DB connection
```
