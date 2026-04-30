# Voyagr — AI Optimal Travel Planner

A full-stack travel planning web application with AI-powered route optimization, dynamic itinerary generation, budget tracking, and smart packing lists.

---

## 🚀 Quick Start

```bash
# No build tools needed — runs entirely in the browser

# Option 1: Open directly
open index.html   # macOS
start index.html  # Windows

# Option 2: Serve locally (recommended for full features)
python3 -m http.server 3000
# Then visit: http://localhost:3000

# Option 3: Node.js
npx serve .
# Then visit: http://localhost:3000
```

---

## 📁 Project Structure

```
voyagr/
├── index.html                  # Main HTML entry point
├── css/
│   ├── main.css                # Design system, layout, typography
│   └── components.css          # Component-specific styles
├── js/
│   ├── data/
│   │   ├── destinations.js     # 6 destination datasets with tips, weather, routes
│   │   └── itineraries.js      # Full day-by-day plans + packing lists
│   ├── utils/
│   │   ├── optimizer.js        # Route scoring & TSP optimizer
│   │   └── storage.js          # LocalStorage persistence layer
│   ├── components/
│   │   ├── tripForm.js         # Trip planning form with autocomplete
│   │   ├── itinerary.js        # Day-by-day timeline view
│   │   ├── routeCompare.js     # Multi-mode route comparison + charts
│   │   ├── budget.js           # Budget tracker with expense logging
│   │   ├── packing.js          # Smart packing checklist
│   │   └── saved.js            # Saved trips management
│   ├── pages/
│   │   └── app.js              # App shell, router, toast system
│   └── main.js                 # Bootstrap & loader
└── README.md
```

---

## ✨ Features

### 🗺 Trip Planner
- Smart destination autocomplete with 6 Indian destinations
- Travel style preferences (beaches, heritage, food, adventure, etc.)
- Budget estimation engine based on destination, duration, group size, and style
- Popular route cards with AI scores

### 📅 Itinerary
- Full day-by-day timeline for Goa (5 days) and Coorg (3 days)
- Color-coded activity types: Transport, Food, Sightseeing, Stay, Activity
- Cost estimates per activity
- 7-day weather forecast per destination
- Local insider tips curated per destination
- Emergency contacts for each city

### 🔀 Route Comparison
- Multi-mode comparison: Flight, Train, Self-drive, Bus
- AI composite scoring (cost × time × comfort × flexibility × experience)
- Interactive radar chart comparison
- Cost comparison bar chart
- Per-person and total cost breakdown

### 💰 Budget Tracker
- AI budget estimation with split by category
- Donut chart + daily spend bar chart
- Real-time expense logging with categories
- Budget vs actual tracking
- Persisted via LocalStorage

### 🎒 Packing Checklist
- Smart lists tailored to trip type (beach vs hills)
- Priority levels: Must-have 🔴 / Recommended 🟡 / Nice to have 🟢
- Check/uncheck persistence per trip
- Progress tracker

### 🌍 Saved Trips
- Multiple trips saved to LocalStorage
- Quick load / delete
- Trip summary cards

---

## 🛠 Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | Vanilla HTML, CSS, JavaScript (ES6+) |
| Charts | Chart.js 4.4 |
| Fonts | Cormorant Garamond, Syne, JetBrains Mono |
| Storage | Browser LocalStorage |
| Optimization | Custom OR-Tools-style nearest-neighbour TSP |
| CDN | Google Fonts, jsDelivr |

---

## 🏆 Hackathon Architecture (Production Vision)

```
Frontend (this project)
    ↓ REST API calls
Google Cloud Backend:
    ├── Cloud Run (FastAPI) — Route optimizer (OR-Tools)
    ├── Gemini API — Itinerary generation & local tips
    ├── Google Maps Platform — Real routing & places data
    ├── BigQuery — Historical demand & pricing analytics
    ├── Pub/Sub — Real-time price alerts
    └── Firestore — User profiles & trip persistence
```

---

## 🗺 Destinations Included

| Destination | Category | Avg Budget | Days |
|-------------|----------|------------|------|
| Goa | Beach | ₹22,000 | 5 |
| Coorg | Hills | ₹14,000 | 3 |
| Rajasthan | Heritage | ₹38,000 | 7 |
| Hampi | Heritage | ₹8,000 | 2 |
| Manali | Mountain | ₹18,000 | 4 |
| Kerala Backwaters | Nature | ₹25,000 | 5 |

---

## 📝 License
MIT — Free for hackathon and personal use.
