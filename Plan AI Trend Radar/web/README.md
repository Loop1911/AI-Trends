# AI Trend Radar frontend

A React, Vite and TypeScript frontend that explains emerging AI practices in
plain English.

## Run locally

```bash
cd web
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Use a real API

Mock data is used by default. Create a `.env.local` file in `/web` to connect
the typed API client to a backend:

```bash
VITE_USE_MOCK=false
VITE_API_URL=http://localhost:8000
```

The frontend expects these endpoints:

- `GET /trends` with an optional `since` query parameter
- `GET /topics/:id`
- `GET /digest`

Remove the variables or set `VITE_USE_MOCK=true` to return to local mock data.
