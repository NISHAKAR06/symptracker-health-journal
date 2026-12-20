# Symptora

**Understand Your Symptoms. Track Your Health.**

Symptora is a full-stack, patient-focused symptom tracking and health analytics web application built with **FastAPI**, **SQLAlchemy**, **SQLite**, **React**, **Vite**, **Tailwind CSS**, and **Recharts**.

It enables patients to log symptoms with severity ratings (1–10), review their chronological symptom history with filtering and search, and explore 30-day rolling daily average severity trends powered by live backend calculations.

---

## Features

- **Overview Dashboard**: Real-time summary KPIs (Total Entries, Average Severity, Highest Severity, Latest Symptom), a 30-day severity trend chart, recent 5 symptom activity entries, quick logging action, and clear empty states.
- **Log Symptoms**: Validated symptom entry form with Patient ID, multiline description (max 500 chars, whitespace-trimmed and empty-rejected), interactive 1–10 severity slider with clinical scale labels (`Very Mild` to `Very Severe`), duplicate-submission guard, confirmation card, and toast notifications.
- **Symptom History**: Chronological thin-rule data table (ascending UTC timestamp order so the latest entries appear at the bottom), search by description, severity range filter, date filter, color-coded severity badges, and clear empty states.
- **Health Analytics**: 30-day rolling daily average severity Recharts line chart (UTC-based, excludes future-dated entries, keeps unlogged days as `null` gaps rather than zero), plus period summary statistics (total symptoms, mean severity, peak severity, active logging days).
- **Multi-Patient Scoping**: Switch active Patient ID from the header (persisted in `localStorage`, defaults to `PAT001`). Strict backend filtering prevents cross-patient data leakage.
- **Resilient Error Handling**: Structured Pydantic validation errors (HTTP 422), safe database/server error handlers (HTTP 500 without leaking stack traces), and frontend retryable error banners for network/API failures.

---

## Screenshots

> Screenshots can be captured locally once both servers are running:
>
> - **Overview Dashboard** (`http://localhost:5173/`) — KPI cards, 30-day trend, recent activity
> - **Log Symptoms** (`http://localhost:5173/log`) — Interactive 1–10 severity slider and validation
> - **Symptom History** (`http://localhost:5173/history`) — Chronological table with search & filters
> - **Health Analytics** (`http://localhost:5173/analytics`) — 30-day daily average severity chart

---

## Technology Stack

### Frontend
- React 18
- Vite 6
- JavaScript (ES Modules)
- Tailwind CSS 3
- React Router DOM 6
- Axios
- Recharts 2
- Lucide React
- React Hot Toast

### Backend
- Python 3.12 (compatible with 3.11+)
- FastAPI 0.115
- SQLAlchemy 2.0
- Pydantic 2.10
- SQLite
- Uvicorn

### Testing
- Pytest
- FastAPI TestClient
- HTTPX

---

## Architecture Overview

Symptora follows a clean layered architecture separating HTTP transport, validation, persistence, business analytics logic, and UI presentation:

```text
React SPA (Vite :5173)
   │  Axios (proxied /api -> :8000 in dev)
   ▼
FastAPI Routes (health, symptoms, analytics)
   │  Pydantic v2 strict request/response schemas
   ▼
Services (30-day UTC analytics) & CRUD Layer
   │  SQLAlchemy 2.0 parameterized ORM queries
   ▼
SQLite Database (symptora.db)
```

---

## Project Structure

```text
symptrackr-health-journal/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py              # FastAPI app, CORS, lifespan, exception handlers
│   │   ├── database.py          # SQLite engine, PRAGMA foreign_keys, get_db session
│   │   ├── models.py            # SymptomLog SQLAlchemy model + CHECK constraints
│   │   ├── schemas.py           # Strict Pydantic v2 schemas & validators
│   │   ├── crud.py              # Parameterized create/retrieve DB operations
│   │   ├── routes/
│   │   │   ├── __init__.py
│   │   │   ├── health.py        # GET /api/health
│   │   │   ├── symptoms.py      # POST /api/symptoms, GET /api/symptoms/{patient_id}
│   │   │   └── analytics.py     # GET /api/analytics/{patient_id}
│   │   └── services/
│   │       ├── __init__.py
│   │       └── analytics.py     # 30-day UTC daily average calculation
│   ├── scripts/
│   │   └── seed.py              # Idempotent dev seed script (--reset supported)
│   ├── tests/
│   │   ├── __init__.py
│   │   ├── conftest.py          # Isolated temp SQLite fixture
│   │   ├── test_health.py
│   │   ├── test_symptoms.py
│   │   └── test_analytics.py
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── analytics/SeverityChart.jsx
│   │   │   ├── common/EmptyState.jsx, ErrorMessage.jsx, LoadingSpinner.jsx, PageHeader.jsx
│   │   │   ├── dashboard/RecentSymptoms.jsx, StatCard.jsx
│   │   │   ├── layout/Header.jsx, MainLayout.jsx, Sidebar.jsx
│   │   │   └── symptoms/SeverityBadge.jsx, SymptomForm.jsx, SymptomTable.jsx
│   │   ├── hooks/useAnalytics.js, useSymptoms.js
│   │   ├── pages/Analytics.jsx, Dashboard.jsx, LogSymptoms.jsx, SymptomHistory.jsx
│   │   ├── services/api.js, analyticsService.js, symptomService.js
│   │   ├── utils/dateUtils.js, severityUtils.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── .env.example
├── .gitignore
└── README.md
```

---

## Database Schema

Table: `symptom_logs`

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | `INTEGER` | Primary Key, Auto Increment | Indexed |
| `patient_id` | `VARCHAR(64)` | `NOT NULL`, Indexed | Trimmed non-empty string |
| `description` | `VARCHAR(500)` | `NOT NULL` | Trimmed non-empty string |
| `severity` | `INTEGER` | `NOT NULL`, `CHECK (1 <= severity <= 10)` | Strict integer rating |
| `timestamp` | `DATETIME` | `NOT NULL`, Indexed | Server-generated UTC timestamp |

---

## API Endpoints

### 1. Health Check
`GET /api/health`

**Response (`200 OK`)**
```json
{
  "status": "healthy",
  "service": "Symptora API"
}
```

### 2. Create Symptom
`POST /api/symptoms`

**Request Body**
```json
{
  "patient_id": "PAT001",
  "description": "Headache",
  "severity": 7
}
```

**Response (`201 Created`)**
```json
{
  "message": "Symptom logged successfully",
  "data": {
    "id": 1,
    "patient_id": "PAT001",
    "description": "Headache",
    "severity": 7,
    "timestamp": "2026-12-19T09:40:00.123456Z"
  }
}
```

**Validation Errors (`422 Unprocessable Entity`)**
- Empty or whitespace-only `patient_id` or `description`
- Description longer than 500 characters
- `severity` outside `1..10`, missing, float, string, or boolean (no silent coercion)

### 3. Retrieve Patient Symptoms
`GET /api/symptoms/{patient_id}`

Returns all entries for `{patient_id}` sorted ascending by `(timestamp, id)`.

**Response (`200 OK`)**
```json
{
  "patient_id": "PAT001",
  "total": 2,
  "data": [
    {
      "id": 1,
      "patient_id": "PAT001",
      "description": "Headache",
      "severity": 7,
      "timestamp": "2026-12-19T09:00:00Z"
    }
  ]
}
```

### 4. Patient 30-Day Analytics
`GET /api/analytics/{patient_id}`

Calculates daily average severities for the last 30 UTC calendar days (inclusive of today UTC). Excludes future-dated entries and represents days without logs as `null`.

**Response (`200 OK`)**
```json
{
  "patient_id": "PAT001",
  "period_days": 30,
  "start_date": "2026-11-20",
  "end_date": "2026-12-19",
  "total_records": 9,
  "average_severity": 5.0,
  "highest_severity": 8,
  "active_days": 8,
  "daily_trend": [
    {
      "date": "2026-11-20",
      "average_severity": null,
      "count": 0
    },
    {
      "date": "2026-12-14",
      "average_severity": 7.5,
      "count": 2
    }
  ]
}
```

---

## Prerequisites

- **Python** 3.11 or higher (verified on Python 3.12.10)
- **Node.js** 18+ and **npm** (verified on Node v22.15.0 / npm 11.2.0)
- **Git**

---

## Backend Setup

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Optionally copy `.env.example` to `.env` to customize `DATABASE_URL` or `CORS_ORIGINS`.

---

## Frontend Setup

```powershell
cd frontend
npm install
```

By default, Vite proxies `/api` requests to `http://127.0.0.1:8000` during development. To target a different backend URL, copy `.env.example` to `.env` and set `VITE_API_BASE_URL`.

---

## Running Both Applications

Open two terminal windows:

**Terminal 1 — Backend API (`http://127.0.0.1:8000`)**
```powershell
cd backend
.\.venv\Scripts\uvicorn.exe app.main:app --reload --port 8000
```
Interactive API docs are available at `http://127.0.0.1:8000/docs`.

**Terminal 2 — Frontend App (`http://localhost:5173`)**
```powershell
cd frontend
npm run dev
```

---

## Seeding Sample Data

The seed script inserts 9 realistic symptom entries for `PAT001` across the last 30 days (including two entries on the same day to demonstrate daily averaging). It is safe to run multiple times without creating duplicates.

```powershell
cd backend
.\.venv\Scripts\python.exe scripts\seed.py
```

To clear the development database and re-seed from scratch:

```powershell
.\.venv\Scripts\python.exe scripts\seed.py --reset
```

---

## Running Automated Tests

Tests use an isolated temporary SQLite database per test via pytest's `tmp_path` fixture and never touch the development database.

```powershell
cd backend
.\.venv\Scripts\pytest.exe -v
```

Test coverage includes:
- Health check (`200 OK`)
- Valid creation (`201 Created`) and whitespace trimming
- Empty/whitespace-only description rejection (`422`)
- Severity bounds (`0`, `11` rejected; `1`, `10` accepted)
- Strict non-integer severity rejection (`float`, `str`, `bool`, `None`)
- Required `patient_id` validation
- Five distinct entries stored with unique timestamps and ascending sort verification
- Cross-patient data isolation
- Empty patient history response
- 30-day analytics daily averages, missing-day `null` handling, >30-day exclusion, future-date exclusion, and empty analytics state

---

## Technical Decisions & Trade-offs

- **SQLite + SQLAlchemy 2.0**: Chosen for zero-configuration local persistence while keeping parameterized ORM queries and database-level `CHECK` constraints. Switching to PostgreSQL later requires only changing `DATABASE_URL`.
- **Strict Pydantic Severity Validation**: Using a `mode="before"` validator rejects booleans, floats, and numeric strings (no silent coercion) to match clinical data integrity expectations.
- **UTC Storage, Local Display**: All timestamps are generated server-side in UTC and restored to UTC-aware `datetime` objects on read (SQLite strips `tzinfo`). The frontend renders dates/times in the user's local timezone while analytics group consistently by UTC calendar date.
- **No Line Fabrication for Missing Days**: Recharts uses `connectNulls={false}` and the API returns `null` for unlogged days so gaps are never misrepresented as severity `0`.
- **Thin-Rule Spec-Sheet Table**: Informed by Inspo (`DESIGN.md` — Sardine AI Swiss minimalist light system: `#F6F8FC` canvas, `#FFFFFF` Bento cards, `#081026` ink, `#4B5BFC` cobalt accent, monospace IDs/timestamps), the symptom history table uses horizontal dividers without zebra striping and subtle hover highlights for readability.
- **No Authentication**: Explicitly out of scope for this local patient-tracking application. Patient scoping is enforced via `patient_id`.

---

## Known Limitations

- No user authentication or role-based access control (anyone with the URL can switch `patient_id`).
- Delete/edit endpoints are not currently included in the API contract (append-only symptom log).
- SQLite is designed for local single-writer usage; high-concurrency deployments should migrate to PostgreSQL.
- `npm` reports a deprecation notice for `recharts@2.x` in favor of v3, which was retained for stable React 18 compatibility.
- Production Vite bundle (`dist/`) is ~697 kB before gzip (206 kB gzipped), largely due to Recharts.

---

## AI Usage

This project was developed with assistance from **Antigravity** (AI coding assistant) and the **Inspo MCP** design reference server:

- **Planning & Architecture**: Structured the layered FastAPI backend (`routes`, `services`, `crud`, `schemas`, `models`), SQLite setup, and React component hierarchy based on the specification.
- **Design Inspiration**: Used Inspo MCP (`recommend`) and [DESIGN.md](DESIGN.md) (Sardine AI Swiss minimalist light design system) to define the `#F6F8FC` canvas, `#FFFFFF` Bento cards, `#081026` ink, `#4B5BFC` cobalt primary accent, `#7EA1F3` support blue, `Space Grotesk` / `Inter` / `JetBrains Mono` typography, and crisp architectural radii.
- **Code Generation**: Generated backend modules, pytest suite, idempotent seed script, React components/pages, Tailwind styling, and documentation.
- **Manual / Automated Verification & Changes Made**:
  - Detected that `python` was not on the default Windows PATH and located Python 3.12 (`C:\Users\NISHAKART\AppData\Local\Programs\Python\Python312\python.exe`) to create `backend/.venv`.
  - Noted that the Inspo MCP connection dropped after the initial `recommend` call; later incorporated the full extracted Sardine AI `DESIGN.md` specification directly.
  - Caught and fixed a Vite CLI flag issue where `npm run dev -- --host 127.0.0.1 --port 5173` caused npm to pass bare positional arguments to Vite; restarted cleanly via `npm run dev`.
  - Caught a stale Vite Tailwind cache (`node_modules\.vite`) during live Chrome QA that mixed previous dark-mode utility classes with light-mode styles; cleared the cache, restarted Vite, and re-verified all computed tokens (`#F6F8FC`, `#FFFFFF`, `#081026`, `#4B5BFC`).
  - Added `id`/`name` attributes to the header Patient ID input to resolve a DevTools accessibility notice, added `whitespace-nowrap` on the `RECORDED TIME` table header to prevent wrapping, and added an inline SVG favicon to silence `/favicon.ico` 404s.
  - Verified all 17 backend pytest tests pass (`0.79s`), verified seed script idempotency across two consecutive runs, verified `npm run build` succeeds, and verified live UI flows in Chrome across all four pages (Overview, Log Symptoms validation/submission, Symptom History ascending order/search/clear, and Health Analytics Recharts tooltip) with zero JS or API errors.

