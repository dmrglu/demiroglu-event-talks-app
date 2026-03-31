# TechTalks 2026 - Event Schedule App

A modern, responsive single-page application for managing and viewing a 1-day technical event schedule. Built with a Node.js backend and a vanilla JavaScript frontend.

## 🚀 Features

- **Single-Track Schedule:** Automatically calculated 1-day schedule starting at 10:00 AM.
- **Smart Transitions:** Built-in 10-minute transition periods between every talk.
- **Lunch Break:** A dedicated 1-hour lunch break automatically inserted after the third talk.
- **Category Search:** Real-time filtering system to find talks by technical keywords (e.g., AI, Performance, Rust).
- **Responsive Design:** Optimized for both desktop and mobile viewing.
- **Lightweight Architecture:** No heavy frontend frameworks—just clean HTML, CSS, and JavaScript.

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Frontend:** HTML5, CSS3 (Flexbox/Grid), Vanilla JavaScript (ES6+)
- **API:** RESTful JSON endpoint for schedule data.

## 📋 Schedule Logic

- **Start Time:** 10:00 AM
- **Talk Duration:** 1 hour each
- **Transitions:** 10 minutes between talks
- **Lunch Break:** 1 hour (starts at 01:20 PM)
- **End Time:** 05:40 PM

## 📦 Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/dmrglu/demiroglu-event-talks-app.git
   cd demiroglu-event-talks-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## 🏃 Usage

1. Start the local server:
   ```bash
   node server.js
   ```

2. Open your browser and navigate to:
   `http://localhost:3000`

## 📂 Project Structure

```text
├── public/
│   ├── app.js          # Frontend logic & filtering
│   ├── index.html      # Main application skeleton
│   └── styles.css      # Custom styling & responsive rules
├── .gitignore          # Excluded files for version control
├── package.json        # Node.js dependencies & metadata
└── server.js           # Express server & mock schedule data
```

## 🧪 Testing

- **Verify Schedule:** Ensure the first talk starts exactly at 10:00 AM and includes all 6 talks.
- **Filter Search:** Use the search bar to filter by categories like "AI" or "Cloud".
- **Responsive Check:** Open browser dev tools and toggle device toolbar to verify mobile layout.

## 📄 License

This project is licensed under the ISC License.
