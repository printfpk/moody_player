# Moody Player

Mood-based music recommender that detects facial expressions in the browser, maps them to a mood, and fetches matching songs from the backend. Frontend is a Vite + React app using `face-api.js`; backend is an Express + MongoDB API that stores audio metadata in MongoDB and uploads audio files to ImageKit.

## Project structure

- [frontend/](frontend/) – React UI (Vite), face detection, song list
- [backend/](backend/) – Express API, MongoDB models, ImageKit upload service

## Features

- Detects facial expressions locally with `face-api.js`
- Fetches mood-matched songs via `/songs` API
- Uploads audio to ImageKit and stores song metadata in MongoDB
- Simple player controls per track

## Prerequisites

- Node.js 18+ and npm
- MongoDB instance/URI
- ImageKit account (public/private keys, URL endpoint)
- Webcam access for mood detection

## Setup

### Backend

1) Install deps:
```
cd backend
npm install
```

2) Create `.env` in `backend/`:
```
MONGODB_URL=mongodb+srv://<user>:<pass>@<cluster>/<db>?retryWrites=true&w=majority
IMAGEKIT_PUBLIC_KEY=your_public_key
IMAGEKIT_PRIVATE_KEY=your_private_key
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_id
```

3) Run the API (default port 3000):
```
npm run start   # or: node server.js
```

#### API endpoints

- `POST /songs` (multipart/form-data)
  - Fields: `title` (string), `artist` (string), `mood` (string), `audio` (file)
  - Uploads audio to ImageKit and saves song document
  - Response: `{ message, song }`

- `GET /songs?mood=<mood>`
  - Returns songs matching the `mood`
  - Response: `{ message, songs: [...] }`

#### Data model

`song` collection: `{ title: String, artist: String, audio: String (URL), mood: String }`

### Frontend

1) Install deps:
```
cd frontend
npm install
```

2) Start dev server (Vite on 5173):
```
npm run dev
```

3) Open the app, allow webcam, click Detect Mood to fetch recommendations.

#### Backend URL

The frontend currently calls `https://moody-player-backend-3aug.onrender.com/songs`. If running the backend locally, update the URL in [frontend/src/components/FacialExpression.jsx](frontend/src/components/FacialExpression.jsx) to your API origin (e.g., `http://localhost:3000/songs`).

## Deployment notes

- Ensure the `public/models/` Face API model files are hosted with the frontend (already included).
- Expose backend over HTTPS if serving to browsers for webcam + fetch.
- Provide the correct `.env` values in your hosting platform for the backend.

## Troubleshooting

- Face models fail to load: confirm `public/models` is served and paths are correct.
- Camera blocked: allow webcam access in the browser.
- Empty song list: verify the backend URL and that songs exist for the requested mood.
- Upload errors: check ImageKit credentials and folder permissions.
