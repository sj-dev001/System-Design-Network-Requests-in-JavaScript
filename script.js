const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const locationEl = document.getElementById('location');
const temperatureEl = document.getElementById('temperature');
const descriptionEl = document.getElementById('description');
const humidityEl = document.getElementById('humidity');
const windEl = document.getElementById('wind');
const feelsLikeEl = document.getElementById('feelsLike');
const errorMessage = document.getElementById('errorMessage');

async function fetchWeather(city) {
  const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('City not found');
    }

    const data = await response.json();

    if (data.error) {
      throw new Error(data.error);
    }

    const current = data.current_condition[0];
    const location = data.nearest_area[0];

    const cityName = location.areaName[0].value;
    const country = location.country[0].value;
    const region = location.region[0].value;

    locationEl.textContent = `${cityName}, ${region}, ${country}`;
    temperatureEl.textContent = `${current.temp_C}°C`;
    descriptionEl.textContent = current.weatherDesc[0].value;
    humidityEl.textContent = `${current.humidity}%`;
    windEl.textContent = `${current.windspeedKmph} km/h`;
    feelsLikeEl.textContent = `${current.FeelsLikeC}°C`;

    errorMessage.classList.remove('visible');
  } catch (error) {
    errorMessage.textContent = error.message === 'Failed to fetch'
      ? 'Unable to reach weather service. Please try again.'
      : `Could not find weather for "${city}". Please check the city name.`;
    errorMessage.classList.add('visible');

    locationEl.textContent = '--';
    temperatureEl.textContent = '--°C';
    descriptionEl.textContent = '--';
    humidityEl.textContent = '--%';
    windEl.textContent = '-- km/h';
    feelsLikeEl.textContent = '--°C';
  }
}

function handleSearch() {
  const city = searchInput.value.trim();
  if (city) {
    fetchWeather(city);
  }
}

searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    handleSearch();
  }
});

fetchWeather('London');
