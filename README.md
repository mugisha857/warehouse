# Smart Warehouse Stock Control System

Full-stack multi-warehouse inventory dashboard.

**Stack:** React (Vite) + TailwindCSS · Node.js (Express) · MySQL

## Quick Start

### 1. Database
```bash
mysql -u root -p < backend/database/schema.sql
```

### 2. Backend
```bash
cd backend
cp .env.example .env   # edit DB creds
npm install
npm run dev            # http://localhost:4000
```

### 3. Frontend
```bash
cd frontend
npm install
npm run dev            # http://localhost:5173
```

## API Endpoints

| Method | Route | Description |
|---|---|---|
| GET | /api/warehouses | List warehouses |
| POST | /api/warehouses | Create warehouse |
| GET | /api/stocks | All stocks (joined with warehouse) |
| GET | /api/stocks/warehouse/:id | Stocks per warehouse |
| GET | /api/stocks/low | Low stock items (qty <= threshold) |
| POST | /api/stocks | Create stock item |
| PUT | /api/stocks/:id | Update stock |
| DELETE | /api/stocks/:id | Delete stock |
| POST | /api/movements/transfer | Transfer stock between warehouses |
| GET | /api/movements | List movements |
| GET | /api/dashboard/kpi | KPI summary |

## Features
- Multi-warehouse inventory tracking
- Real-time KPI cards (total items, low-stock alerts, active warehouses)
- Stock transfer modal with client-side validation
- Color-coded capacity badges
- Dark / light theme toggle
