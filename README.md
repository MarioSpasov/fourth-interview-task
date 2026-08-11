# Weather Forecast Application

A modern React web application that displays a 5-day weather forecast with hourly details. Built with Vite, React, and the OpenWeatherMap API.

## Features

- **Geolocation Support**: Automatically loads weather for your current location
- **City Search**: Search for any city to view its 5-day forecast
- **5-Day Forecast**: Clean, readable display of daily weather with min/max temperatures
- **Hourly Details**: Drill into hourly forecasts for selected days
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Data**: Weather data from OpenWeatherMap API

## Prerequisites

- Node.js 16+ and npm
- OpenWeatherMap API key (free tier available)

## Setup Instructions

### 1. Get an OpenWeatherMap API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Go to "API keys" section and copy your API key
4. Note: Free tier API keys may take 5-10 minutes to activate

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root (or copy from `.env.example`):

```bash
cp .env.example .env
```

Then edit `.env` and add your OpenWeatherMap API key:

```
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

## Running Locally

### Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173/`

### Production Build

```bash
npm run build
```

Output files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Running Tests

### Run All Tests

```bash
npm test
```

### Run Tests with UI

```bash
npm run test:ui
```

### Run Tests with Coverage

```bash
npm run test:coverage
```

## Project Structure

```
weather-forecast/
├── src/
│   ├── api/
│   │   ├── weatherApi.js              # API utilities and data processing
│   │   └── weatherApi.test.js         # API tests
│   ├── components/
│   │   ├── SearchBar.jsx              # City search input
│   │   ├── SearchBar.css
│   │   ├── SearchBar.test.jsx         # SearchBar tests
│   │   ├── DailyForecast.jsx          # 5-day forecast display
│   │   ├── DailyForecast.css
│   │   ├── ForecastCard.jsx           # Single day card
│   │   ├── ForecastCard.css
│   │   ├── ForecastCard.test.jsx      # ForecastCard tests
│   │   ├── HourlyDetails.jsx          # Hourly drill-down modal
│   │   └── HourlyDetails.css
│   ├── hooks/
│   │   └── useGeolocation.js          # Geolocation hook
│   ├── App.jsx                        # Main application component
│   ├── App.css                        # Application styles
│   ├── main.jsx                       # React entry point
│   └── index.css                      # Global styles
├── .env                               # Environment variables (local)
├── .env.example                       # Environment variables template
├── vite.config.js                     # Vite configuration
├── package.json
└── README.md
```

## Architecture & Design Decisions

### Component Structure

The application is structured with a clear separation of concerns:

- **App.jsx**: Main container managing application state and API calls
- **SearchBar**: Reusable search component with loading state
- **DailyForecast**: Container for displaying the 5-day forecast
- **ForecastCard**: Presentational component for individual days
- **HourlyDetails**: Modal component for detailed hourly information

### State Management

The app uses React hooks for state management:

- `useState` for local component state
- `useEffect` for side effects (geolocation, API calls)
- Custom `useGeolocation` hook for location retrieval

### API Integration

The `weatherApi.js` module handles:

- API requests to OpenWeatherMap
- Data transformation and grouping by day
- Error handling and validation

### Testing Strategy

Tests focus on critical functionality:

- **API utilities**: Data transformation and calculation logic
- **Components**: User interactions and rendering
- **Hooks**: Geolocation behavior (where feasible)

## Key Features Explained

### Geolocation

When the app loads, it requests the user's browser geolocation. If granted, it automatically loads the weather for that location. This is done via the `useGeolocation` custom hook.

### City Search

Users can search for any city by name. The search validates input and makes API requests to fetch weather data for the specified location.

### 5-Day Forecast

The OpenWeatherMap 5-day forecast API provides data in 3-hour intervals. The app processes this data to:

- Group forecasts by date
- Calculate daily min/max temperatures
- Determine the most common weather description for the day
- Display weather icons

### Hourly Details

Clicking on a forecast card opens a modal showing all hourly forecasts for that day, including:

- Time
- Temperature
- Weather condition
- Humidity percentage

## Error Handling

The application handles several error scenarios:

- **Geolocation denied**: Shows warning message, allows manual city search
- **API errors**: Displays user-friendly error messages
- **Invalid city**: Provides feedback to user to check spelling
- **Network errors**: Catches and reports axios errors

## Styling & Responsive Design

The app uses:

- CSS Grid for responsive forecast cards
- Flexbox for layout
- Media queries for mobile optimization
- Linear gradient background for visual appeal
- Accessible color contrast

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Linting

Run the linter to check code quality:

```bash
npm run lint
```

## Dependencies

### Core

- **React 19**: UI framework
- **Axios**: HTTP client for API requests

### Development & Testing

- **Vite**: Build tool and dev server
- **Vitest**: Unit testing framework
- **@testing-library/react**: React testing utilities
- **Oxlint**: Static analysis

## Future Enhancements

Possible improvements for future versions:

- Add temperature unit toggle (°C / °F)
- Implement weather alerts
- Add forecast caching with IndexedDB
- Support for multiple locations/favorites
- Dark mode toggle
- Weather maps and radar
- Precipitation probability display
- Wind speed and direction
- UV index information

## Troubleshooting

### API key not working

- Verify the key in `.env` file
- Free tier keys take 5-10 minutes to activate
- Check OpenWeatherMap dashboard for API key status

### Geolocation not working

- Check browser permissions
- Use HTTPS in production (required by browsers)
- Test city search as fallback

### Tests failing

- Ensure all dependencies installed: `npm install`
- Clear node_modules and reinstall if needed

## License

This project is open source and available under the MIT License.

## Credits

- Weather data: [OpenWeatherMap](https://openweathermap.org/)
- Icons: OpenWeatherMap API
- Built with: React, Vite, Vitest
