# Usely Problem Radar

A clean, minimal AI-powered problem discovery platform that scans the web for trending problems and opportunities.

## Features

- **Fixed Header**: Usely logo, search functionality, and profile management
- **Dynamic Problem Feed**: Responsive grid layout displaying problem cards
- **Problem Cards**: Each card shows title, source, and key metrics (demand, urgency, market potential)
- **Search Functionality**: Filter problems by title or source
- **Responsive Design**: 3 columns on desktop, 1 column on mobile
- **Modern UI**: Black and green color scheme with smooth hover effects

## Tech Stack

- **Frontend**: React 18
- **Styling**: Tailwind CSS
- **Build Tool**: Create React App

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Fixed header with logo, search, profile
│   ├── SearchBar.js       # Search input component
│   ├── ProblemFeed.js     # Main feed container
│   └── ProblemCard.js     # Individual problem card
├── App.js                 # Main application component
├── index.js              # React entry point
└── index.css             # Global styles and Tailwind imports
```

## Color Palette

- **Primary**: Black (#000000)
- **Accent**: Green (#00FF00) 
- **Text**: White (#FFFFFF)
- **Borders**: Green with white hover effects

