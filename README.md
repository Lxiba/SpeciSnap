# SpeciSnap

AI-powered species identification app. Upload or snap a photo of any animal, plant, or flower and get instant identification with detailed info.
Returns species name, scientific name, type, confidence, description, habitat, diet/plant type, fun facts, similar species, and Wikipedia links.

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

## Install as Mobile App

SpeciSnap is a Progressive Web App — you can install it on your phone:

1. Open the app URL in Chrome (Android) or Safari (iOS)
2. **Android**: Tap the "Install App" button in the header, or tap the browser menu > "Add to Home Screen"
3. **iOS**: Tap the Share button > "Add to Home Screen"
4. The app will appear on your home screen and work like a native app with full camera access
