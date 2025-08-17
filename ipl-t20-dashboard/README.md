# IPL T20 Live Dashboard

A responsive, mobile-first dashboard application displaying real-time IPL T20 match information including live matches, upcoming matches, points table, and full match schedule.

## Tech Stack

- **Next.js** (React framework with server-side rendering)
- **TypeScript** (for type safety)
- **Tailwind CSS** (utility-first CSS framework)
- **Node.js API routes** (for data fetching/scraping endpoints)

## Features

- Displays current live match details or upcoming matches when live match is unavailable.
- Shows IPL points table with wins, losses, points, and net run rate.
- Displays complete IPL match schedule.
- Mobile-first responsive UI styled with Tailwind CSS.
- Dummy data fallback via `/lib/fetchIplData.ts` (can be replaced with real scraping or API logic).

## Setup Instructions

### Prerequisites
- Node.js and npm installed on your machine
- Basic knowledge of command line interface and Git

### Installation

1. Clone the repository:

2. Install dependencies:

3. Run the development server:

4. Open http://localhost:3000 in your browser to view the app.

### Project Structure

- `/components` — React components for UI (MatchCard, LiveMatch, PointsTable, etc.)
- `/pages` — Next.js pages including API routes (e.g., `/api/scrape`)
- `/lib` — Utility for fetching/scraping IPL data (dummy by default)
- `/types` — TypeScript interfaces for data types
- `/public` — Static assets such as team logos (place `.png` images here)
- `/styles` — Global CSS including Tailwind imports
