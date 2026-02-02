document.getElementById("current-datetime").innerHTML = localStorage.getItem("Time Header")
document.getElementById("sunTimeFlag").setAttribute('src',`https://flagcdn.com/w40/${localStorage.getItem("Country Code")}.png`)
document.getElementById("sunTimeCountry").innerHTML = localStorage.getItem("Country Name")
document.getElementById("sunTimeCity").innerHTML = localStorage.getItem("City Name")
document.getElementById("plans-count").textContent = localStorage.getItem("WanderLast Plans") ? JSON.parse(localStorage.getItem("WanderLast Plans")).length : 0;

setInterval(() => {
   document.getElementById("loading-overlay").classList.add("hidden");
}, 1000);

const date = new Date().toISOString().slice(0,10)
document.getElementById("SunsetCity").innerHTML = localStorage.getItem("City Name")
const dateForm =new Date().toLocaleTimeString('en-US', { month: 'long', day: '2-digit',year:'numeric'}).slice(0,18)
const dateDay = new Date().toLocaleString('en-US', { weekday: 'long' })


document.getElementById("sunTimeDay").innerHTML = dateDay
document.getElementById("sunTimeDate").innerHTML = dateForm
fetch(`https://api.sunrise-sunset.org/json?lat=${localStorage.getItem("City Latitude")}&lng=${localStorage.getItem("City Longitude")}&date=${date}&formatted=0`)
.then(res => res.json())
.then(data => {
    const sunriseUTC = document.getElementById("sunDawn")
     sunriseUTC.innerHTML = new Date(data.results.civil_twilight_begin).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
     const sunriseTime = document.getElementById("Sunrise")
     sunriseTime.innerHTML = new Date(data.results.sunrise).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
     const solarNoon = document.getElementById("SolarNoon")
     solarNoon.innerHTML = new Date(data.results.solar_noon).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
     const sunsetTime = document.getElementById("Sunset")
     sunsetTime.innerHTML = new Date(data.results.sunset).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
     const duskTime = document.getElementById("Dusk")
     duskTime.innerHTML = new Date(data.results.civil_twilight_end).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
        const daylightLength = document.getElementById("dayLight")
        const daylightHours = Math.floor((new Date(data.results.sunset) - new Date(data.results.sunrise)) / (1000 * 60 * 60))
        const daylightMinutes = Math.floor(((new Date(data.results.sunset) - new Date(data.results.sunrise)) % (1000 * 60 * 60)) / (1000 * 60))
        daylightLength.innerHTML = `${daylightHours}h ${daylightMinutes}m`
        
        const sunrise = new Date(data.results.sunrise)
        const sunset = new Date(data.results.sunset)
        const now = new Date()
        const totalDaySeconds = (sunset - sunrise) / 1000
        let elapsedSeconds = (now - sunrise) / 1000
        elapsedSeconds = Math.max(0, Math.min(elapsedSeconds, totalDaySeconds))
        
        // Update daylight length in stats
        const dayLengthValueStat = document.getElementById("dayLengthValue")
        dayLengthValueStat.textContent = `${daylightHours}h ${daylightMinutes}m`
        
        // Calculate and display percentage of 24 hours
        const percentageOf24Hours = (totalDaySeconds / (24 * 3600)) * 100
        const dayPercentageValue = document.getElementById("dayPercentageValue")
        dayPercentageValue.textContent = `${percentageOf24Hours.toFixed(1)}%`
        
                // Calculate progress percentage and update progress bar
        const dayProgressFill = document.getElementsByClassName("day-progress-fill")[0]
        dayProgressFill.setAttribute("style", `width: ${percentageOf24Hours}%`)
        


        // Calculate total darkness in 24 hours
        const totalNightSeconds = (24 * 3600) - totalDaySeconds
        const darknessHours = Math.floor(totalNightSeconds / 3600)
        const darknessMinutes = Math.floor((totalNightSeconds % 3600) / 60)
        
        const dayDarknessValue = document.getElementById("dayDarknessValue")
        dayDarknessValue.textContent = `${darknessHours}h ${darknessMinutes}m`
    })