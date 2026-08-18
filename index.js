
const API_KEY = "053c3b9593343fd317edea4c25d56ffd"; 


const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherDetails = document.getElementById("weatherDetails");
const errorMessage = document.getElementById("errorMessage");

const cityNameEl = document.getElementById("cityName");
const weatherIconEl = document.getElementById("weatherIcon");
const temperatureEl = document.getElementById("temperature");
const descriptionEl = document.getElementById("description");
const humidityEl = document.getElementById("humidity");
const windSpeedEl = document.getElementById("windSpeed");

async function fetchWeather(city) {
  if (!city.trim()) {
    showError("Please enter a city name.");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;

  try {
    errorMessage.textContent = "";
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("City not found. Try again!");
      } else {
        throw new Error("Unable to fetch weather data.");
      }
    }

    const data = await response.json();
    displayWeather(data);

  } catch (error) {
    showError(error.message);
  }
}

function displayWeather(data) {
  cityNameEl.textContent = `${data.name}, ${data.sys.country}`;
  temperatureEl.textContent = Math.round(data.main.temp);
  humidityEl.textContent = data.main.humidity;
  windSpeedEl.textContent = Math.round(data.wind.speed * 3.6); // Converts m/s to km/h
  descriptionEl.textContent = data.weather[0].description;

  // High quality @4x icon URL
  const iconCode = data.weather[0].icon;
  weatherIconEl.src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

  weatherDetails.classList.remove("hidden");
}

function showError(msg) {
  weatherDetails.classList.add("hidden");
  errorMessage.textContent = msg;
}

searchBtn.addEventListener("click", () => {
  fetchWeather(cityInput.value);
});

cityInput.addEventListener("keyup", (event) => {
  if (event.key === "Enter") {
    fetchWeather(cityInput.value);
  }
});