let apiKey = "1f6ef7dfc503b9c88c4bc87d3f8d01d4";

let baseURL = "https://api.openweathermap.org/data/2.5/weather";

let cityInput = document.querySelector("#cityInput");
let searchBtn = document.querySelector("#searchBtn");
let weatherInfo = document.querySelector("#weatherInfo");
let cityName = document.querySelector("#cityName");
let temperature = document.querySelector("#temperature");
let condition = document.querySelector("#condition");
let humidity = document.querySelector("#humidity");
let windSpeed = document.querySelector("#windSpeed");
let errorMsg = document.querySelector("#errorMsg");
let loading = document.querySelector("#loading");

function showLoading() {
  loading.classList.remove("hidden");
  weatherInfo.classList.add("hidden");
  errorMsg.classList.add("hidden");
}

function showError(message) {
  errorMsg.textContent = message;
  errorMsg.classList.remove("hidden");
  weatherInfo.classList.add("hidden");
  loading.classList.add("hidden");
}

function showWeather(data) {
  cityName.textContent = `${data.name}, ${data.sys.country}`;
  temperature.textContent = `${Math.round(data.main.temp)}°C`;
  condition.textContent = data.weather[0].description;
  humidity.textContent = `💧${data.main.humidity}%`;
  windSpeed.textContent = `💨${data.wind.speed}m/s`;

  weatherInfo.classList.remove("hidden");
  loading.classList.add("hidden");
  errorMsg.classList.add("hidden");
}

async function getWeather(city) {
  showLoading();

  try {
    let response = await fetch(
      `${baseURL}?q=${city}&appid=${apiKey}&units=metric`,
    );

    if (!response.ok) {
      throw new Error("No city Found!!");
    }

    let data = await response.json();
    showWeather(data);
    // weatherInfo(data);
  } catch (err) {
    showError(err.message);
  }
}

searchBtn.addEventListener("click", () => {
  let city = cityInput.value.trim();

  if (city == "") {
    showError("Empty Field!!");
    return;
  }
  getWeather(city);
});

cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});
