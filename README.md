# Farm2Pharma & TeleHealth AI

A full-stack hackathon project connecting rural patients to AI-powered preliminary
health guidance and real specialist doctors via video teleconsultation.

**Stack:** React.js + Vite + Tailwind CSS + React Router (frontend) · Node.js + Express.js + MongoDB (backend)

---

## Project Structure

```
farm2pharma/
├── frontend/           # React + Vite + Tailwind app
│   ├── public/
│   │   └── favicon.png # Your uploaded logo, used as the browser tab icon
│   └── src/
│       ├── assets/logo.png       # Same logo, used throughout the UI
│       ├── api/                  # Axios client
│       ├── context/               # AuthContext (patient/doctor sessions)
│       ├── components/
│       │   ├── common/           # Logo, Button, Card, Badge
│       │   └── layout/           # Navbar, Footer, Dashboard shell, Auth layout, Route guards
│       ├── pages/
│       │   ├── patient/          # Patient dashboard, AI chat, image upload, booking, prescriptions
│       │   └── doctor/           # Doctor dashboard, prescription writer
│       └── utils/mockData.js     # Dummy doctors/appointments/prescriptions/AI logic
│
└── backend/             # Express + MongoDB API
    └── src/
        ├── config/db.js          # MongoDB connection
        ├── models/                # Patient, Doctor, Appointment, Prescription (Mongoose)
        ├── controllers/           # Business logic per resource
        ├── routes/                # REST endpoints
        ├── middleware/auth.js     # JWT auth + role guard
        └── utils/seed.js          # Seeds demo patient/doctor accounts
```

## Getting Started

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env       # edit MONGO_URI / JWT_SECRET as needed
npm run seed                # creates demo patient@demo.com and doctor@demo.com (password123)
npm run dev                 # starts API on http://localhost:5000
```

The backend will still boot without MongoDB running, but database-backed routes will fail
until `MONGO_URI` points to a reachable instance (local `mongod` or MongoDB Atlas).

### 2. Frontend

```bash
cd frontend
npm install
npm run dev                 # starts Vite dev server, proxies /api to http://localhost:5000
```

Open the printed local URL. The Vite dev server proxies `/api/*` requests to the Express
backend (see `vite.config.js`), and production builds serve from `dist/`.

### Demo Credentials (after seeding)

| Role    | Email             | Password    |
|---------|-------------------|-------------|
| Patient | patient@demo.com  | password123 |
| Doctor  | doctor@demo.com   | password123 |

> Note: The pages currently call the mock data in `src/utils/mockData.js` for a fully
> working, no-backend-required demo experience (ideal for hackathon judging). The Express
> API and MongoDB models are fully wired and ready — swap the mock calls for `api/client.js`
> calls (`POST /api/patients/login`, `POST /api/ai/analyze-symptoms`, etc.) to go fully live.

## Favicon & Logo

Your uploaded logo is used in two places:
- `frontend/public/favicon.png` — the browser tab icon (configured via `<link rel="icon">` in `index.html`)
- `frontend/src/assets/logo.png` — used in the `<Logo />` component across navbar, footer, auth pages, and prescriptions

## Key Workflows Implemented

1. Patient Registration/Login → AI Health Assistant chat → optional image upload → AI guidance
2. Appointment booking with specialist filtering and slot selection
3. Doctor login → dashboard with AI-flagged patient queue → video consultation → digital prescription
4. Patient dashboard → My Prescriptions → PDF download (via `jspdf` + `html2canvas`)

## Production Notes

- Passwords are hashed with `bcryptjs`; sessions use JWT (`jsonwebtoken`).
- Medical image uploads are handled with `multer`, stored under `backend/uploads/`.
- All dummy/demo data is isolated in `mockData.js` and `seed.js` for easy replacement with real integrations.
