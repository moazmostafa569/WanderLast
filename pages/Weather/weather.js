document.getElementById("current-datetime").innerHTML = localStorage.getItem("Time Header")
document.getElementById("weather-selection-flag").setAttribute("src",`https://flagcdn.com/w40/${localStorage.getItem("Country Code")}.png`)
document.getElementById("weather-selection-name").innerHTML = localStorage.getItem("Country Name")
document.getElementById("weather-city").innerHTML = localStorage.getItem("City Name")
document.getElementById("plans-count").textContent = localStorage.getItem("WanderLast Plans") ? JSON.parse(localStorage.getItem("WanderLast Plans")).length : 0;

setInterval(() => {
   document.getElementById("loading-overlay").classList.add("hidden");
}, 1000);

if(localStorage.getItem("Country Name"))
{
    document.getElementById("weather-content").classList.remove("hidden")
}

// Function to get weather data with coordinates
async function fetchWeatherData() {
    const lat = localStorage.getItem("City Latitude");
    const lng = localStorage.getItem("City Longitude");
    
    // Check if coordinates exist
    if (!lat || !lng) {
        console.warn("City coordinates not found in localStorage");
        return;
    }
 
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,uv_index&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant&timezone=auto`)
     .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
     })
     .then(data => {
        console.log(data);
        
        // Validate data structure
        if (!data || !data.current || !data.daily || !data.hourly) {
            throw new Error("Invalid weather data structure");
        }
        
        const weatherCodeDescriptions = {
          0: "Clear sky",
          1: "Mainly clear",
          2: "Partly cloudy",
          3: "Overcast",
          45: "Foggy",
          48: "Depositing rime fog",
          51: "Light drizzle",
          53: "Moderate drizzle",
          55: "Dense drizzle",
          61: "Slight rain",
          63: "Moderate rain",
          65: "Heavy rain",
          71: "Slight snow",
          73: "Moderate snow",
          75: "Heavy snow",
          77: "Snow grains",
          80: "Slight rain showers",
          81: "Moderate rain showers",
          82: "Violent rain showers",
          85: "Slight snow showers",
          86: "Heavy snow showers",
          95: "Thunderstorm",
          96: "Thunderstorm with slight hail",
          99: "Thunderstorm with heavy hail"
        };
        
        function getWeatherDescription(code) {
          return weatherCodeDescriptions[code] || "Unknown";
        }
        
        function getWeatherIcon(code) {
          if (code === 0 || code === 1) return `<i class="fa-solid fa-sun"></i>`;
          if (code === 2) return `<i class="fa-solid fa-cloud-sun"></i>`;
          if (code === 3) return `<i class="fa-solid fa-cloud"></i>`;
          if (code === 45 || code === 48) return `<i class="fa-solid fa-cloud"></i>`;
          if (code >= 51 && code <= 55) return `<i class="fa-solid fa-cloud-rain"></i>`;
          if (code >= 61 && code <= 65) return `<i class="fa-solid fa-cloud-rain"></i>`;
          if (code >= 71 && code <= 77) return `<i class="fa-solid fa-snowflake"></i>`;
          if (code >= 80 && code <= 86) return `<i class="fa-solid fa-cloud-showers-heavy"></i>`;
          if (code >= 95 && code <= 99) return `<i class="fa-solid fa-bolt"></i>`;
          return `<i class="fa-solid fa-sun"></i>`;
        }
        
        // Update current weather data
        document.getElementById("weather-selection-name").innerHTML = localStorage.getItem("Country Name");
        document.getElementById("weatherCity").innerHTML = localStorage.getItem("City Name");
        document.getElementById("weather-selection-flag").setAttribute("src",`https://flagcdn.com/w40/${localStorage.getItem("Country Code")}.png`);
        document.getElementsByClassName("weather-time")[0].innerHTML = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
        document.getElementById("weatherTemp").innerHTML = Math.floor(data.current.temperature_2m); 
        document.getElementsByClassName("weather-condition")[0].innerHTML = getWeatherDescription(data.current.weather_code);
        document.getElementsByClassName("weather-feels")[0].innerHTML = "Feels like " + Math.round(data.current.apparent_temperature) + "°C";
        document.getElementsByClassName("high")[0].innerHTML = "<i class='fa-solid fa-arrow-up'></i> " + Math.floor(data.daily.temperature_2m_max[0]) + "°";
        document.getElementsByClassName("low")[0].innerHTML = "<i class='fa-solid fa-arrow-down'></i> " + Math.floor(data.daily.temperature_2m_min[0]) + "°";
        document.getElementById("humidity-value").innerHTML = data.current.relative_humidity_2m + "%";
        document.getElementsByClassName("detail-bar-fill")[0].style.width = data.current.relative_humidity_2m + "%";
        document.getElementById("wind-value").innerHTML = Math.round(data.current.wind_speed_10m) + " m/s";
        document.getElementById("uv-value").innerHTML = Math.round(data.current.uv_index);
        document.getElementById("precipitation-value").innerHTML = data.hourly.precipitation_probability[0] + "%";
        document.getElementsByClassName("detail-extra")[0].innerHTML = Math.round(data.daily.precipitation_sum[0]) + "mm expected";
        document.getElementById("sunrise-value").innerHTML = new Date(data.daily.sunrise[0]).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        document.getElementById("sunset-value").innerHTML = new Date(data.daily.sunset[0]).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        // Create "Now" hourly item
        const firstHourlyItem = document.createElement("div");
        firstHourlyItem.className = "hourly-item now";
        const hourlyTime = document.createElement("span");
        hourlyTime.className = "hourly-time";
        hourlyTime.innerHTML = "Now";
        const hourlyTemp = document.createElement("span");
        hourlyTemp.className = "hourly-temp";
        hourlyTemp.innerHTML = Math.round(data.current.temperature_2m) + "°";
        const hourlyIcon = document.createElement("div");
        hourlyIcon.className = "hourly-icon";
        hourlyIcon.innerHTML = getWeatherIcon(data.current.weather_code);
        firstHourlyItem.appendChild(hourlyTime);
        firstHourlyItem.appendChild(hourlyIcon);
        firstHourlyItem.appendChild(hourlyTemp);
        document.getElementById("hourly-forecast").appendChild(firstHourlyItem);
        
        // Create hourly forecast items
        for (let i = 1; i < 24; i++) {
          const hourlyItem = document.createElement("div");
          hourlyItem.className = "hourly-item";
          const hourlyTimeSpan = document.createElement("span");
          hourlyTimeSpan.className = "hourly-time";
          hourlyTimeSpan.innerHTML = localStorage.getItem("Offset Hours")? `${(i + parseInt(localStorage.getItem("Offset Hours").split(":")[0])) % 24}:00` : `${i}:00`;
          const hourlyTempSpan = document.createElement("span");
          hourlyTempSpan.className = "hourly-temp";
          const hourlyIconDiv = document.createElement("div");
          hourlyIconDiv.className = "hourly-icon";
          hourlyIconDiv.innerHTML = getWeatherIcon(data.hourly.weather_code[i]);
          hourlyTempSpan.innerHTML = Math.round(data.hourly.temperature_2m[i]) + "°";
          hourlyItem.appendChild(hourlyTimeSpan);
          hourlyItem.appendChild(hourlyIconDiv);
          hourlyItem.appendChild(hourlyTempSpan);
          document.getElementById("hourly-forecast").appendChild(hourlyItem);
        }
        
        // Create today's forecast card
        const todayForecast = document.createElement("div");
        todayForecast.className = "forecast-day today";
        const todayDate = document.createElement("div");
        todayDate.className = "forecast-day-name";
        todayDate.innerHTML = `<span class="day-label">Today</span><span class="day-date">${new Date(data.daily.time[0]).toLocaleDateString('en-US', { weekday: 'long' })}</span>`;
        const todayIcon = document.createElement("div");
        todayIcon.className = "forecast-icon";
        todayIcon.innerHTML = getWeatherIcon(data.daily.weather_code[0]);
        const todayTemps = document.createElement("div");
        todayTemps.className = "forecast-temps";
        todayTemps.innerHTML = `<span class="temp-max">${Math.round(data.daily.temperature_2m_max[0])}°</span><span class="temp-min">${Math.round(data.daily.temperature_2m_min[0])}°</span>`;
        todayForecast.appendChild(todayDate);
        todayForecast.appendChild(todayIcon);
        todayForecast.appendChild(todayTemps);
        document.getElementsByClassName("forecast-list")[0].appendChild(todayForecast);
        // Create forecast cards for the next 6 days
        for (let i = 1; i < 7; i++) {
          const forecastDay = document.createElement("div");
          forecastDay.className = "forecast-day";
          const forecastDate = document.createElement("div");
          forecastDate.className = "forecast-day-name";
          const dayLabel = i === 1 ? "Tomorrow" : new Date(data.daily.time[i]).toLocaleDateString('en-US', { weekday: 'short' });
          forecastDate.innerHTML = `<span class="day-label">${dayLabel}</span><span class="day-date">${new Date(data.daily.time[i]).toLocaleDateString('en-US', { month: 'numeric', day: 'numeric' })}</span>`;
          const forecastIcon = document.createElement("div");
          forecastIcon.className = "forecast-icon";
          forecastIcon.innerHTML = getWeatherIcon(data.daily.weather_code[i]);
          const forecastTemps = document.createElement("div");
          forecastTemps.className = "forecast-temps";
          forecastTemps.innerHTML = `<span class="temp-max">${Math.round(data.daily.temperature_2m_max[i])}°</span><span class="temp-min">${Math.round(data.daily.temperature_2m_min[i])}°</span>`;
          forecastDay.appendChild(forecastDate);
          forecastDay.appendChild(forecastIcon);
          forecastDay.appendChild(forecastTemps);
          document.getElementsByClassName("forecast-list")[0].appendChild(forecastDay);
        }
    })
    .catch(error => {
      console.error("Error fetching weather data:", error);
    });
}

fetchWeatherData();
