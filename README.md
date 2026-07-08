# KEA Clone Dashboard

A starter monorepo for a dashboard application with a frontend and backend. This repository follows the requested structure for a KEA-style dashboard using React, Vite, Express, and MongoDB-ready backend scaffolding.

## Structure

- `client/`: React dashboard frontend
- `server/`: Express API backend
- `.env`: environment configuration example

## Frontend

- React
- Vite
- Tailwind CSS
- React Router
- Framer Motion
- React Icons
- Recharts

## Backend

- Node.js
- Express.js
- CORS
- Morgan

## Setup

1. Install dependencies

```bash
npm install
npm install --prefix client
npm install --prefix server
```

2. Run development servers

```bash
npm run dev
```

3. Frontend available at `http://localhost:5173`
4. Backend available at `http://localhost:4000`

## Notes

This scaffold includes a responsive dashboard layout, sidebar, navbar, and feature pages. The backend includes an Express API stub ready for future CRM CSV importer endpoints.
