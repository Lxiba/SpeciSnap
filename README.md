# SpeciSnap

AI-powered species identification app. Upload or snap a photo of any animal, plant, or flower and get instant identification with detailed info.

## Features

- **Instant Species ID** — Upload a photo or use your camera to identify animals, plants, flowers, and fungi
- **Detailed Info** — Get common name, scientific name, habitat, diet, fun facts, and confidence scores
- **Similar Species** — When confidence is low, see alternative species it could be
- **Wikipedia Enrichment** — Automatically pulls images and links from Wikipedia
- **Mobile App (PWA)** — Install on your phone for a native app experience with camera access
- **Drag & Drop** — Drag images directly into the app or click to browse

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React + Vite + Tailwind CSS v4 |
| Backend | Python + FastAPI |
| AI | Google Gemini 2.0 Flash (Vision) |
| Info enrichment | Wikipedia REST API |
| Mobile | Progressive Web App (PWA) |

## Quick Start

### 1. Get a Gemini API Key

Get a free API key from [Google AI Studio](https://aistudio.google.com/apikey).

### 2. Configure the Backend

```bash
cd backend
```

Edit `.env` and add your key:

```
GEMINI_API_KEY=your_key_here
```

Install dependencies and start:

```bash
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### 3. Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

## Install as Mobile App

SpeciSnap is a Progressive Web App — you can install it on your phone:

1. Open the app URL in Chrome (Android) or Safari (iOS)
2. **Android**: Tap the "Install App" button in the header, or tap the browser menu > "Add to Home Screen"
3. **iOS**: Tap the Share button > "Add to Home Screen"
4. The app will appear on your home screen and work like a native app with full camera access

## Color Theme

Forest green (`#2D5016`) + Coffee brown (`#6F4E37`) — defined as Tailwind theme colors.

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/identify` | Identify species from base64 image |

### POST `/api/identify`

```json
{
  "image_base64": "base64_encoded_image_data",
  "mime_type": "image/jpeg"
}
```
Returns species name, scientific name, type, confidence, description, habitat, diet/plant type, fun facts, similar species, and Wikipedia links.
