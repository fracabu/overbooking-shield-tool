# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Overbooking Shield is a defensive security tool designed to detect calendar booking overlaps across multiple channels (Airbnb, Booking.com, personal sites). It helps prevent overbooking by analyzing iCal feeds and identifying conflicting reservations.

## Architecture

The application consists of two main parts:

### Frontend (React + TypeScript + Vite)
- **App.tsx**: Main application component with authentication system, calendar URL inputs, API calls, and result display
- **App.jsx**: Legacy version of main component (simpler, no authentication)  
- **components/CalendarView.tsx**: Advanced calendar visualization using `react-big-calendar` with Italian localization
- **components/CalendarView.jsx**: Legacy calendar component
- Built with React 18, TypeScript, Tailwind CSS
- Uses `lucide-react` for icons and `react-big-calendar` for calendar display
- Features dark/light mode toggle and Italian localization

### Backend (Express.js + Node.js)
- **server.js**: Express API server that processes iCal feeds
- Fetches calendar data from external URLs using `axios` with custom HTTPS agent (ignores SSL certificate errors for compatibility)
- Parses iCal format using `node-ical` library
- Detects overlapping bookings using `date-fns` interval comparison with `areIntervalsOverlapping`
- Platform detection logic based on URL patterns (Airbnb, Booking.com, personal sites)
- Comprehensive logging for debugging calendar parsing issues
- Runs on port 5005

## Common Development Commands

### Frontend Development
```bash
# Start frontend development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```

### Backend Development
```bash
# Start backend server
npm run dev:server
```

### Full Application
To run the complete application, you need both servers:
1. Frontend: `npm run dev` (runs on Vite's default port)
2. Backend: `npm run dev:server` (runs on port 5005)

## Key Technologies & Libraries

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS
- **Backend**: Express.js, Node.js (ES modules)
- **Calendar Processing**: `node-ical` for parsing, `date-fns` for date operations
- **UI Components**: `react-big-calendar` with Italian localization
- **Icons**: `lucide-react`
- **HTTP Client**: `axios`

## API Endpoints

- `POST /api/check-calendars`: Main endpoint that accepts array of iCal URLs and returns events + overlap analysis
- `GET /api/health`: Health check endpoint
- `GET /`: Root endpoint returning API information

## Code Structure & Important Details

### Mixed File Formats
- The codebase contains both TypeScript (.tsx) and JavaScript (.jsx) versions of components
- App.tsx is the current production version with authentication and dark mode
- App.jsx is a simpler legacy version
- Both CalendarView versions exist for compatibility

### Authentication System (App.tsx)
- Simple demo authentication system with hardcoded credentials (demo/demo123)
- localStorage-based session persistence
- Login/logout functionality with state management

### Calendar Processing Logic (server.js)
- Custom iCal parsing with extensive logging for debugging
- Platform detection based on URL patterns:
  - `airbnb` in URL → Airbnb platform (red color, 'A' icon)
  - `booking` in URL → Booking.com platform (blue color, 'B' icon)
  - Other URLs → Personal site (green color, 'P' icon)
- Title improvement logic for generic event names (CLOSED, Busy, Not available)
- Date handling supports both Date objects and ISO strings
- Skip invalid events with proper error logging

### Calendar Visualization Features
- Color-coded events by booking source
- Italian language UI and date formatting
- Platform icons in calendar events
- Multiple calendar views (month, week, day, agenda)
- Event statistics and legend
- Responsive design with Tailwind CSS
- Custom CSS styling for react-big-calendar

### Configuration Files
- **vite.config.ts**: Vite configuration with React plugin and lucide-react optimization
- **eslint.config.js**: ESLint configuration with TypeScript and React support
- **tsconfig.json**: TypeScript project references setup
- **tailwind.config.js**: Tailwind CSS configuration
- **postcss.config.js**: PostCSS with Tailwind and autoprefixer

## Development Notes

- The application uses ES modules (`"type": "module"` in package.json)
- Backend runs on port 5005 and frontend connects to `http://localhost:5005`
- Calendar events are processed and standardized before overlap detection
- Error handling for failed calendar fetches and invalid data
- HTTPS agent configured to ignore SSL certificate errors for external calendar compatibility
- Extensive console logging in backend for debugging calendar parsing issues
- Italian localization throughout the UI
- Dark mode support with localStorage persistence
- Authentication state persisted in localStorage