# Weather App

A modern, responsive weather application built with React and Material-UI that provides real-time weather information for any city worldwide.

## Features

- **Real-time Weather Data**: Get current weather information using the OpenWeather API
- **Dynamic Weather Icons**: Different icons for different weather conditions (Sunny, Rainy, Cold)
- **Responsive Design**: Built with Material-UI for a clean, modern interface
- **Error Handling**: User-friendly error messages for invalid city names
- **Weather Details**: Comprehensive weather information including:
	- Current Temperature
	- Humidity
	- Minimum Temperature
	- Maximum Temperature
	- "Feels Like" Temperature
	- Weather Description

## Technologies Used

- React.js
- Material-UI (MUI)
- OpenWeather API
- Vite
- CSS3

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone [your-repository-url]
cd react-weather-app
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory and add your OpenWeather API key:
```env
VITE_API_KEY=your_api_key_here
```

4. Start the development server:
```bash
npm run dev
```

## Project Structure

- `src/`
	- `App.jsx` - Root component
	- `WeatherApp.jsx` - Main weather application component
	- `SearchBox.jsx` - City search component
	- `InfoBox.jsx` - Weather information display component
	- `SearchBox.css` - Styles for search component
	- `InfoBox.css` - Styles for information display

## Environment Variables

The application uses the following environment variables:

- `VITE_API_KEY` - Your OpenWeather API key

## Components

### SearchBox
- Handles city input and API requests
- Implements error handling for invalid cities
- Uses Material-UI TextField and Button components

### InfoBox
- Displays weather information in a card format
- Dynamic weather images based on conditions
- Shows temperature, humidity, and weather description
- Uses Material-UI Card components and weather icons

### WeatherApp
- Main component that manages state
- Coordinates between SearchBox and InfoBox components
- Provides initial weather data

## API Integration

The app uses the OpenWeather API to fetch weather data. The API endpoint used is:
```javascript
https://api.openweathermap.org/data/2.5/weather
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Author

Created by Akshay

## Acknowledgments

- OpenWeather API for providing weather data
- Material-UI for the component library
- Unsplash for weather images
