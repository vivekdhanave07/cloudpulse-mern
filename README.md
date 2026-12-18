# CloudPulse — DevOps Incident & Health Tracker

A full-stack MERN application designed to help engineering and DevOps teams log, track, filter, and resolve service incidents across environments (`Production`, `Staging`, `Development`).

![CloudPulse Dashboard](./cloudpulse-mern/screenshots/dashboard.png)

## Features
- Real-time incident counters (Total, Open, Investigating, Resolved)
- Create incidents with service name, environment, severity, and description
- Status workflow management (`Open` → `Investigating` → `Resolved`)
- Filter incidents by status via backend query parameters
- Full frontend and backend validation with centralized error handling
- `/api/health` endpoint for service uptime monitoring

## Tech Stack
- **Frontend:** React.js (Vite), Axios, CSS3
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose

## Architecture
- `cloudpulse-mern/backend/`: REST API structured into `config/`, `models/`, `routes/`, and `middleware/`
- `frontend/`: Component-based React UI with centralized API service layer (`src/api/`)

## Setup & Installation
1. Clone the repository: `git clone <your-repo-url>`
2. Backend setup:
   - `cd cloudpulse-mern/backend && npm install`
   - Create `.env` with `PORT=5000` and `MONGO_URI=<your-mongodb-uri>`
   - Run `npm run dev`
3. Frontend setup:
   - `cd frontend && npm install`
   - Run `npm run dev`

## Known Limitations
- No user authentication / RBAC implemented in v1.
- No pagination for very large incident lists (currently sorted by newest first).

## AI Development Experience (Code0 VS Code Extension)
I used the **Code0 VS Code Extension** throughout development to accelerate scaffolding, debugging, and verification:
1. **Mongoose Schema & Validation:** Used Code0 to draft the `Incident` schema with enum constraints and maxlength rules. *Independent verification:* Tested submitting empty payloads and invalid enum values to confirm `400 Bad Request` responses.
2. **Centralized Express Error Middleware:** Used Code0 to generate `errorHandler.js` covering `ValidationError` and `CastError`. *Independent verification:* Sent a `PATCH` request with a malformed ObjectId and confirmed a clean JSON error returned instead of a crash.
3. **REST API Filtering:** Used Code0 to implement dynamic query parameter filtering in `GET /api/incidents`. *Independent verification:* Verified `?status=Resolved` returns only resolved documents directly from MongoDB.
4. **React State & API Integration:** Used Code0 to refactor `fetchIncidents`, `updateIncident`, and `deleteIncident` into `src/api/incidentApi.js` for cleaner component separation. *Independent verification:* Verified UI updates and persistence across page reloads.