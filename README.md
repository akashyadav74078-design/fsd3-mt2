# Campus Lost and Found Portal (`fsd3-mt2`)

Full Stack Development – MT2 Practical Examination project built with **React.js (Vite)**, **Node.js**, **Express.js**, **MongoDB**, and **Mongoose**.

**Submitted by:** Akashh yadav  
**Roll Number:** 2500320100127

## Live Deployment

- **Frontend (Render Static Site):** https://fsd3-mt2-frontend-2qjq.onrender.com
- **Backend API (Render Web Service):** https://fsd3-mt2-8hyc.onrender.com

## Features

- **Dashboard**: Displays total item reports, lost items, found items, open reports, returned items, and recent reports.
- **Report Item**: Submit a lost or found item report with full validation; every new report starts with status `Open`.
- **Browse Items**: View all reported items, search by item name, filter by report type (`Lost` / `Found`) and category (`Electronics`, `ID Card`, `Books`, `Bags`, `Accessories`, `Other`), and delete reports.
- **Item Details**: View complete report information and update status between `Open`, `Claimed`, and `Returned` (or delete the report).
- **Persistent Footer**: Displays the student name and roll number on every page.

## Project Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ItemForm.jsx
│   │   │   ├── ItemList.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ReportItem.jsx
│   │   │   ├── BrowseItems.jsx
│   │   │   └── ItemDetails.jsx
│   │   ├── services/
│   │   │   ├── item.service.js
│   │   │   └── dashboard.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Item.js
│   ├── controllers/
│   │   ├── item.controller.js
│   │   └── dashboard.controller.js
│   ├── routes/
│   │   ├── item.routes.js
│   │   └── dashboard.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

## Database

- **Database Name**: `CampusLostFoundDB`
- **Collection Name**: `items`
- **Schema Fields**: `itemName`, `description`, `reportType` (`Lost` | `Found`), `category` (`Electronics` | `ID Card` | `Books` | `Bags` | `Accessories` | `Other`), `location`, `reportDate`, `studentName`, `rollNumber`, `contactEmail`, `status` (`Open` | `Claimed` | `Returned`, default `Open`), plus automatic `createdAt` and `updatedAt` timestamps.

## REST API Endpoints

### Item APIs

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/items` | Create a lost/found item report |
| `GET` | `/api/items` | Get all item reports (supports `search`, `reportType`, `category`, `status` query params) |
| `GET` | `/api/items/:id` | Get item report details |
| `PUT` | `/api/items/:id` | Update item details or status |
| `DELETE` | `/api/items/:id` | Delete an item report |

### Dashboard API

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/dashboard` | Get item report statistics |

## Setup & Execution Instructions

### Prerequisites

- Node.js (v18+ recommended)
- MongoDB (local instance or MongoDB Atlas URI)

### 1. Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env and set MONGO_URI if using MongoDB Atlas or a custom URI
npm install
npm run dev
```

The backend runs on `http://localhost:5000`.

### 2. Frontend Setup

Open a second terminal:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

The frontend runs on `http://localhost:5173`.

### 3. Production Build (Frontend)

```bash
cd frontend
npm run build
```

## Notes

- `.env` files, `node_modules/`, and build artifacts are excluded from Git via `.gitignore`.
- Set `VITE_API_BASE_URL` in your frontend deployment environment (e.g., Render) to point to the deployed backend API URL ending with `/api`.
- Set `MONGO_URI` and `FRONTEND_URL` in your backend deployment environment.
