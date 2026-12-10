// Braamfontein current weather using the public Open-Meteo API.
// Coordinates are for the Braamfontein area of Johannesburg.

const WEATHER_API_URL = "https://api.open-meteo.com/v1/forecast?latitude=-26.1929&longitude=28.0341&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=Africa%2FJohannesburg";

function describeWeatherCode(code) {
    const descriptions = {
        0: "Clear sky",
        1: "Mainly clear",
        2: "Partly cloudy",
        3: "Overcast",
        45: "Fog",
        48: "Depositing rime fog",
        51: "Light drizzle",
        53: "Moderate drizzle",
        55: "Dense drizzle",
        61: "Slight rain",
        63: "Moderate rain",
        65: "Heavy rain",
        71: "Slight snowfall",
        73: "Moderate snowfall",
        75: "Heavy snowfall",
        80: "Slight rain showers",
        81: "Moderate rain showers",
        82: "Violent rain showers",
        95: "Thunderstorm",
        96: "Thunderstorm with hail",
        99: "Thunderstorm with heavy hail"
    };

    return descriptions[code] || "Current conditions available";
}

function showWeatherError(message) {
    const status = document.querySelector("#weather-status");
    const result = document.querySelector("#weather-result");
    const retryButton = document.querySelector("#weather-retry");
    const card = document.querySelector("#weather-card");

    if (!status || !result || !retryButton || !card) return;

    status.textContent = message;
    result.hidden = true;
    retryButton.hidden = false;
    card.setAttribute("aria-busy", "false");
}

async function loadBraamfonteinWeather() {
    const status = document.querySelector("#weather-status");
    const result = document.querySelector("#weather-result");
    const retryButton = document.querySelector("#weather-retry");
    const card = document.querySelector("#weather-card");

    // The API feature exists only on the homepage.
    if (!status || !result || !retryButton || !card) return;

    status.textContent = "Loading current weather…";
    result.hidden = true;
    retryButton.hidden = true;
    card.setAttribute("aria-busy", "true");

    try {
        const response = await fetch(WEATHER_API_URL);
        if (!response.ok) {
            throw new Error(`Weather service returned ${response.status}`);
        }

        const data = await response.json();
        if (!data.current || typeof data.current.temperature_2m !== "number") {
            throw new Error("Weather data is unavailable");
        }

        document.querySelector("#weather-temperature").textContent = Math.round(data.current.temperature_2m);
        document.querySelector("#weather-description").textContent = describeWeatherCode(data.current.weather_code);
        document.querySelector("#weather-feels-like").textContent = Math.round(data.current.apparent_temperature);
        document.querySelector("#weather-wind").textContent = Math.round(data.current.wind_speed_10m);

        status.textContent = "Current weather loaded.";
        result.hidden = false;
        card.setAttribute("aria-busy", "false");
    } catch (error) {
        console.error("Unable to load Braamfontein weather:", error);
        showWeatherError("We couldn't load the weather right now. Please check your connection and try again.");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const retryButton = document.querySelector("#weather-retry");
    if (retryButton) retryButton.addEventListener("click", loadBraamfonteinWeather);
    loadBraamfonteinWeather();
});
