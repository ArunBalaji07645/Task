# Security Audit Log Dashboard

A full-stack app for uploading, browsing, and investigating system audit logs.

## Tech Stack

React (Vite) • Node.js • Express • MongoDB (Mongoose)

## Prerequisites

- Node.js 18+
- A MongoDB connection string (local or MongoDB Atlas)

## Setup

### Backend

    cd backend
    npm install
    cp .env.example .env   # fill in MONGO_URI
    npm run dev             # starts on [localhost](http://localhost:5000)

### Frontend

    cd frontend
    npm install
    cp .env.example .env   # set VITE_API_URL if backend isn't on localhost:5000
    npm run dev              # starts on [localhost](http://localhost:5173)

### Loading Test Data (10,000 logs)

    cd backend
    npm run generate   # writes logs.json (10,000 fake records)
    npm run seed        # POSTs the entire file in one request to /api/logs/bulk

You can also drag that generated `logs.json` into the dashboard's upload widget directly.

## API Endpoints

| Method | Endpoint                | Purpose                                   |
|--------|--------------------------|--------------------------------------------|
| POST   | /api/logs/bulk           | Insert an array of log records in one call |
| GET    | /api/logs                | Filtered, sorted, paginated log list       |
| GET    | /api/logs/meta/filters   | Distinct values for populating dropdowns   |

`GET /api/logs` accepts: `page`, `limit`, `sortBy`, `sortOrder`, `search`, `role`, `severity`, `status`, `region`, `action`, `resourceType`, `actor`, `dateFrom`, `dateTo`.

## Technical Decisions

- **MongoDB + Mongoose**: chosen for schema validation on write and straightforward indexing; the log record shape is fixed and well-suited to a document store.
- **Single-request bulk upload, internally batched**: the client sends all 10,000 records in one HTTP call to satisfy the requirement literally, but the server writes to MongoDB in chunks of 1,000 via `insertMany` to avoid one oversized operation and to keep memory usage predictable. `ordered: false` lets valid records insert even if some in the batch fail validation.
- **Field-level validation before insert**: each record is checked for required fields, valid `severity`/`status` enums, and a parseable `timestamp` before hitting the database, with per-record errors returned in the response rather than failing the whole batch.
- **All filtering/sorting/pagination done in the MongoDB query, not in application memory**: `find()` with `skip`/`limit`/`sort` runs directly against indexed fields so the API stays fast regardless of dataset size, and the client never has to download more than one page of results.
- **Indexes on `role`, `severity`, `status`, `region`, `action`, `resourceType`, `timestamp`, plus a compound `{severity, status, timestamp}` index**: these mirror the fields the UI actually filters/sorts by.
- **Regex-based search instead of MongoDB `$text` index**: security engineers often need partial matches (e.g., part of an IP address or email), which a `$text` index doesn't support well since it tokenizes on whole words. Case-insensitive regex across `actor`, `resource`, `ipAddress`, and `action` covers this at the current data scale; a dedicated search engine (Atlas Search/Elasticsearch) would be the next step at much larger volume.
- **Debounced search input (400ms) on the frontend**: prevents firing a request on every keystroke while typing in the search box.
- **`GET /api/logs/meta/filters`**: filter dropdowns are populated from real distinct values in the database rather than hardcoded, so they stay accurate as new log data comes in.
- **Plain CSS instead of a UI framework**: kept the frontend dependency footprint minimal given the scope of the exercise.
- **No authentication layer**: out of scope for this exercise, but a production version would gate the upload endpoint and dashboard behind auth.

## Deployment

- **Database**: MongoDB Atlas free tier.
- **Backend**: Render (or Railway) — root directory `backend`, build `npm install`, start `npm start`, env vars `MONGO_URI` and `CLIENT_URL`.
- **Frontend**: Vercel — root directory `frontend`, build `npm run build`, output `dist`, env var `VITE_API_URL` pointing at the deployed backend + `/api`.

## Possible Future Improvements

- Authentication and role-based access control
- CSV upload support in addition to JSON
- Saved filter presets
- Rate limiting on the bulk upload endpoint
