# Weather App

A beautiful, responsive weather application that fetches real-time weather data using the free [wttr.in](https://wttr.in) API.

## Features

- Real-time weather data for any city worldwide
- Displays temperature, weather description, humidity, wind speed, and feels-like temperature
- Beautiful glassmorphism UI with animated gradient background
- Responsive design for all screen sizes
- Error handling for invalid city names
- Search by city name with Enter key or button click

## Tech Stack

- HTML5
- CSS3 (Flexbox, Grid, animations, glassmorphism)
- Vanilla JavaScript (Fetch API, async/await)
- [wttr.in API](https://wttr.in) (free, no API key required)

## Usage

1. Open `index.html` in your browser
2. Type a city name in the search bar
3. Press Enter or click the search icon
4. View the weather data

The app loads London's weather by default.

## Folder Structure

```
weather-app/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## API

This app uses the [wttr.in](https://wttr.in) API which is free and requires no API key. The endpoint used is:

```
https://wttr.in/{city}?format=j1
```

It returns JSON data including current conditions, location info, and more.
