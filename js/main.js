"use strict";

// Handle page refresh - redirect to Dashboard and clear all localStorage
if (performance.navigation.type === 1 || (performance.getEntriesByType("navigation")[0]?.type === "reload")) {
  localStorage.clear();
  window.location.href = window.location.href.split('/').slice(0, -1).join('/') + '/index.html';
}
document.getElementById("stat-saved").innerHTML = localStorage.getItem("WanderLast Plans") ? JSON.parse(localStorage.getItem("WanderLast Plans")).length : 0;
document.getElementById("plans-count").textContent = localStorage.getItem("WanderLast Plans") ? JSON.parse(localStorage.getItem("WanderLast Plans")).length : 0;

const countriesCities = {
  US: [
    {
      name: "New York",
      lat: 40.7128,
      lon: -74.006,
    },
    {
      name: "Los Angeles",
      lat: 34.0522,
      lon: -118.2437,
    },
    {
      name: "Chicago",
      lat: 41.8781,
      lon: -87.6298,
    },
    {
      name: "Miami",
      lat: 25.7617,
      lon: -80.1918,
    },
    {
      name: "San Francisco",
      lat: 37.7749,
      lon: -122.4194,
    },
  ],
  GB: [
    {
      name: "London",
      lat: 51.5074,
      lon: -0.1278,
    },
    {
      name: "Manchester",
      lat: 53.4808,
      lon: -2.2426,
    },
    {
      name: "Edinburgh",
      lat: 55.9533,
      lon: -3.1883,
    },
    {
      name: "Birmingham",
      lat: 52.4862,
      lon: -1.8904,
    },
    {
      name: "Liverpool",
      lat: 53.4084,
      lon: -2.9916,
    },
  ],
  DE: [
    {
      name: "Berlin",
      lat: 52.52,
      lon: 13.405,
    },
    {
      name: "Munich",
      lat: 48.1351,
      lon: 11.582,
    },
    {
      name: "Frankfurt",
      lat: 50.1109,
      lon: 8.6821,
    },
    {
      name: "Hamburg",
      lat: 53.5511,
      lon: 9.9937,
    },
    {
      name: "Cologne",
      lat: 50.9375,
      lon: 6.9603,
    },
  ],
  FR: [
    {
      name: "Paris",
      lat: 48.8566,
      lon: 2.3522,
    },
    {
      name: "Lyon",
      lat: 45.764,
      lon: 4.8357,
    },
    {
      name: "Marseille",
      lat: 43.2965,
      lon: 5.3698,
    },
    {
      name: "Nice",
      lat: 43.7102,
      lon: 7.262,
    },
    {
      name: "Bordeaux",
      lat: 44.8378,
      lon: -0.5792,
    },
  ],
  IT: [
    {
      name: "Rome",
      lat: 41.9028,
      lon: 12.4964,
    },
    {
      name: "Milan",
      lat: 45.4642,
      lon: 9.19,
    },
    {
      name: "Florence",
      lat: 43.7696,
      lon: 11.2558,
    },
    {
      name: "Venice",
      lat: 45.4408,
      lon: 12.3155,
    },
    {
      name: "Naples",
      lat: 40.8518,
      lon: 14.2681,
    },
  ],
  ES: [
    {
      name: "Madrid",
      lat: 40.4168,
      lon: -3.7038,
    },
    {
      name: "Barcelona",
      lat: 41.3851,
      lon: 2.1734,
    },
    {
      name: "Seville",
      lat: 37.3891,
      lon: -5.9845,
    },
    {
      name: "Valencia",
      lat: 39.4699,
      lon: -0.3763,
    },
    {
      name: "Bilbao",
      lat: 43.263,
      lon: -2.935,
    },
  ],
  NL: [
    {
      name: "Amsterdam",
      lat: 52.3676,
      lon: 4.9041,
    },
    {
      name: "Rotterdam",
      lat: 51.9244,
      lon: 4.4777,
    },
    {
      name: "The Hague",
      lat: 52.0705,
      lon: 4.3007,
    },
    {
      name: "Utrecht",
      lat: 52.0907,
      lon: 5.1214,
    },
  ],
  PT: [
    {
      name: "Lisbon",
      lat: 38.7223,
      lon: -9.1393,
    },
    {
      name: "Porto",
      lat: 41.1579,
      lon: -8.6291,
    },
    {
      name: "Faro",
      lat: 37.0194,
      lon: -7.9322,
    },
  ],
  AT: [
    {
      name: "Vienna",
      lat: 48.2082,
      lon: 16.3738,
    },
    {
      name: "Salzburg",
      lat: 47.8095,
      lon: 13.055,
    },
    {
      name: "Innsbruck",
      lat: 47.2692,
      lon: 11.4041,
    },
  ],
  CH: [
    {
      name: "Zurich",
      lat: 47.3769,
      lon: 8.5417,
    },
    {
      name: "Geneva",
      lat: 46.2044,
      lon: 6.1432,
    },
    {
      name: "Bern",
      lat: 46.948,
      lon: 7.4474,
    },
  ],
  BE: [
    {
      name: "Brussels",
      lat: 50.8503,
      lon: 4.3517,
    },
    {
      name: "Antwerp",
      lat: 51.2194,
      lon: 4.4025,
    },
    {
      name: "Bruges",
      lat: 51.2093,
      lon: 3.2247,
    },
  ],
  SE: [
    {
      name: "Stockholm",
      lat: 59.3293,
      lon: 18.0686,
    },
    {
      name: "Gothenburg",
      lat: 57.7089,
      lon: 11.9746,
    },
    {
      name: "Malmo",
      lat: 55.6059,
      lon: 13.0007,
    },
  ],
  NO: [
    {
      name: "Oslo",
      lat: 59.9139,
      lon: 10.7522,
    },
    {
      name: "Bergen",
      lat: 60.3913,
      lon: 5.3221,
    },
  ],
  DK: [
    {
      name: "Copenhagen",
      lat: 55.6761,
      lon: 12.5683,
    },
    {
      name: "Aarhus",
      lat: 56.1629,
      lon: 10.2039,
    },
  ],
  PL: [
    {
      name: "Warsaw",
      lat: 52.2297,
      lon: 21.0122,
    },
    {
      name: "Krakow",
      lat: 50.0647,
      lon: 19.945,
    },
    {
      name: "Gdansk",
      lat: 54.352,
      lon: 18.6466,
    },
  ],
  CZ: [
    {
      name: "Prague",
      lat: 50.0755,
      lon: 14.4378,
    },
    {
      name: "Brno",
      lat: 49.1951,
      lon: 16.6068,
    },
  ],
  GR: [
    {
      name: "Athens",
      lat: 37.9838,
      lon: 23.7275,
    },
    {
      name: "Thessaloniki",
      lat: 40.6401,
      lon: 22.9444,
    },
  ],
  JP: [
    {
      name: "Tokyo",
      lat: 35.6762,
      lon: 139.6503,
    },
    {
      name: "Osaka",
      lat: 34.6937,
      lon: 135.5023,
    },
    {
      name: "Kyoto",
      lat: 35.0116,
      lon: 135.7681,
    },
  ],
  AU: [
    {
      name: "Sydney",
      lat: -33.8688,
      lon: 151.2093,
    },
    {
      name: "Melbourne",
      lat: -37.8136,
      lon: 144.9631,
    },
    {
      name: "Brisbane",
      lat: -27.4698,
      lon: 153.0251,
    },
  ],
  CA: [
    {
      name: "Toronto",
      lat: 43.6532,
      lon: -79.3832,
    },
    {
      name: "Vancouver",
      lat: 49.2827,
      lon: -123.1207,
    },
    {
      name: "Montreal",
      lat: 45.5017,
      lon: -73.5673,
    },
  ],
  BR: [
    {
      name: "São Paulo",
      lat: -23.5505,
      lon: -46.6333,
    },
    {
      name: "Rio de Janeiro",
      lat: -22.9068,
      lon: -43.1729,
    },
  ],
  MX: [
    {
      name: "Mexico City",
      lat: 19.4326,
      lon: -99.1332,
    },
    {
      name: "Cancun",
      lat: 21.1619,
      lon: -86.8515,
    },
  ],
  EG: [
    {
      name: "Cairo",
      lat: 30.0444,
      lon: 31.2357,
    },
    {
      name: "Alexandria",
      lat: 31.2001,
      lon: 29.9187,
    },
  ],
  IE: [
    {
      name: "Dublin",
      lat: 53.3498,
      lon: -6.2603,
    },
    {
      name: "Cork",
      lat: 51.8985,
      lon: -8.4756,
    },
  ],
  FI: [
    {
      name: "Helsinki",
      lat: 60.1699,
      lon: 24.9384,
    },
  ],
}
setInterval(() => {
   document.getElementById("loading-overlay").classList.add("hidden");
}, 1000);
const countryInput = document.getElementById("countryInput");
const countriesList = document.getElementById("globalCountry");
const citySelect = document.getElementById("globalCity");

fetch("https://date.nager.at/api/v3/AvailableCountries")

  .then(res => res.json())
  .then(data => {
    data.forEach(country => {
      const option = document.createElement("option");
      fetch(`https://flagcdn.com/w40/${country.countryCode.toLowerCase()}.png`)
      // make drop list include flag image + country code + country name in country datalist

      option.value = `${country.countryCode} ${country.name}`;
      countriesList.appendChild(option);

      countryInput.addEventListener("change", () => {
        const value = countryInput.value;
        const selectedCode = value.slice(0, 2);
        const countryName = value.slice(2)
        localStorage.setItem("Country Name", countryName)
        localStorage.setItem("Country Code", selectedCode.toLowerCase())
        // get latitude and longitude of the selected country capital city

        if (selectedCode != "") {
          document.getElementById("selected-destination").setAttribute("class", "selected-destination");
          document.getElementById("selected-country-flag").setAttribute("src", `https://flagcdn.com/w80/${selectedCode.toLowerCase()}.png`);
          document.getElementById("selected-country-name").innerText = countryName;
        }
        // create function to get cityy long and latitude based on country code and city name
        async function getWeather(city, countryCode) {
          try {
            const response = await fetch(
              `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&country=${encodeURIComponent(countryCode)}&limit=1`

            );

            const data = await response.json();
            if (data.results && data.results.length > 0) {
              const result = data.results[0];
              return {
                latitude: result.latitude,
                longitude: result.longitude,
                name: result.name,
                country: result.country,
                timezone: result.timezone
              };
            } else {
              console.warn("No results found for the given city and country");
              return null;
            }


          } catch (error) {
            console.error("Error fetching coordinates:", error);
            return null;
          }
        }

        function setDashFlag(selectedCode) {
          document.getElementById("dashFlag").setAttribute("src", `https://flagcdn.com/w160/${selectedCode.toLowerCase()}.png`)
        }

        document.getElementById("global-search-btn").addEventListener('click', function () {

          if (!countryName.trim() && !citySelect.value.trim()) {
            document.getElementById("toastWarning").classList.remove("hidden");
            setTimeout(() => {
              document.getElementById("toastWarning").classList.add("hidden");

            }, 3000)
          }

          // Get latitude and longitude for the selected city
          getWeather(citySelect.value, selectedCode).then(coordinates => {
            if (coordinates) {
              localStorage.setItem("City Latitude", coordinates.latitude);
              localStorage.setItem("City Longitude", coordinates.longitude);
              localStorage.setItem("City Timezone", coordinates.timezone);
              localStorage.setItem("City Coordinates", JSON.stringify(coordinates));
            }
          });

          document.getElementById("success-toast").classList.remove("hidden")
          document.getElementById("success-toast").innerHTML = `Exploring ${countryName}, ${citySelect.value}!`
          setTimeout(() => {
            document.getElementById("success-toast").classList.add("hidden")
          }, 3000)
          document.getElementById("dashboard-country-info-section").classList.remove("hidden")
          setDashFlag(selectedCode)
          document.getElementById("dashCountryName").innerHTML = countryName;
          fetch(`https://restcountries.com/v3.1/alpha/${selectedCode}`)
            .then(response => response.json())
            .then(data => {
              let altSpellings = data[0].name.official;
              let countryLocation = data[0].region + " • " + data[0].subregion;
              let localTime = data[0].timezones[0];
              function getOffsetMinutes(lt) {
                const sign = lt.includes("+") ? 1 : -1;
                const [h, m] = lt.replace("UTC", "").split(":");
                const totalMinutes = (parseInt(h) * 60 + parseInt(m)) * sign;
                return totalMinutes;
              }
              function getOffsetHours(lt) {
                const totalMinutes = getOffsetMinutes(lt);
                const hours = Math.floor(totalMinutes / 60);
                const minutes = totalMinutes % 60;
                const offsetString = `${hours}:${minutes}`;
                return offsetString;
              }

              const offsetHoursString = getOffsetHours(localTime);
              function getOffsetSeconds(lt) {
                const totalMinutes = getOffsetMinutes(lt);
                const seconds = totalMinutes * 60;
                return seconds;
              }
              function getLocalTime(timezone) {
                const now = new Date()
                const utc = now.getTime() + now.getTimezoneOffset() * 60000
                const offset = getOffsetMinutes(timezone) * 60000
                const localTime = new Date(utc + offset).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })
                //get the hours only 
                // save country hours to local storage

                const localTimeHours = localTime.slice(1, -9);
                localStorage.setItem("Offset Hours", localTimeHours);

                return localTime;
              }

              // Update the displayed local time every second
              const localTimeElement = document.getElementById("country-local-time");
              if (localTimeElement) {
                // Clear any previous interval
                if (window.localTimeInterval) {
                  clearInterval(window.localTimeInterval);
                }
                window.localTimeInterval = setInterval(() => {
                  localTimeElement.innerHTML = getLocalTime(localTime);
                }, 1000);
              }
              let localTimeDisplay = getLocalTime(localTime);
              document.getElementById("country-local-time").innerHTML = localTimeDisplay;
              let currentCity = data[0].capital;
              let CurrentPop = data[0].population;
              let formattedArea = Number(data[0].area).toLocaleString();
              let currentArea = formattedArea + " km²";
              let currentContinent = data[0].continents;
              let startOfWeak = data[0].startOfWeek;
              let callingCode = data[0].idd.root + data[0].idd.suffixes[0];
              let drivingSide = data[0].car.side;
              let currencyObj = data[0].currencies;
              let currencyDisplay = "";
              if (currencyObj && typeof currencyObj === 'object') {
                let firstCurrencyKey = Object.keys(currencyObj)[0];
                let firstCurrency = currencyObj[firstCurrencyKey];
                if (firstCurrency) {
                  currencyDisplay = `${firstCurrency.name} (${firstCurrencyKey} ${firstCurrency.symbol})`;
                }
              }
              let languagesDisplay = "";
              let languages = data[0].languages
              if (languages && typeof languages === "object") {
                let languagesCountry = Object.values(languages).join(", ");

                document.getElementById("countryLanguages").innerHTML = languagesCountry
              }
              // Borders / Neighbors (set all borders for the selected country)
              const neighbors = data[0].borders;
              const neighborsSection = document.getElementById("Neighbors");
              const neighborsTags = document.getElementById("neighborsTags");
              if (Array.isArray(neighbors) && neighbors.length > 0) {
                neighborsSection.classList.remove("hidden");
                neighborsTags.innerHTML = neighbors
                  .map(code => `<span class="extra-tag border-tag">${code}</span>`)
                  .join("");
              } else {
                neighborsSection.classList.add("hidden");
                neighborsTags.innerHTML = "";
              }
              let locationCountry = data[0].maps.googleMaps
              document.getElementById("locationCountry").setAttribute("href", locationCountry)
              document.getElementById("currency").innerHTML = currencyDisplay;
              document.getElementById("startOfWeek").innerHTML = startOfWeak
              document.getElementById("driveSide").innerHTML = drivingSide;
              document.getElementById("collingCode").innerHTML = callingCode;
              document.getElementById("region").innerHTML = currentContinent;
              document.getElementById("countryArea").innerHTML = currentArea;
              document.getElementById("currentPopulation").innerHTML = CurrentPop;
              document.getElementById("currentCity").innerHTML = currentCity;
              document.getElementById("localTime").innerHTML = localTime;
              document.getElementById("countryInfo").innerHTML = altSpellings;
              document.getElementById("countryLocation").innerHTML = `<i class="fa-solid fa-location-dot"></i>` + countryLocation;
            })



        })

        citySelect.innerHTML = "";

        let countriesHasCity = data.filter(city => {
          return city.countryCode === selectedCode;
        });
        countriesHasCity = countriesCities[selectedCode] || [];
        for (let i = 0; i < countriesHasCity.length; i++) {
          const option = document.createElement("option");
          option.value = countriesHasCity[i].name;
          option.textContent = countriesHasCity[i].name;
          const countryCapital = option.textContent;


          if (countriesHasCity.length > 1 && i === 0) {
            const selectOption = document.createElement("option");
            selectOption.value = "";
            selectOption.textContent = "Select city";
            selectOption.selected = true;
            selectOption.disabled = true;
            citySelect.appendChild(selectOption);
          }


          citySelect.appendChild(option);
        }


        // set into local storage

        countryInput.addEventListener("change", () => {
          localStorage.setItem("Country Name", countryName)
          localStorage.setItem("Country Code", selectedCode.toLowerCase())

        })
      });


    });
    const globalYear = document.getElementById("global-year")
    localStorage.setItem("Global Year", globalYear.value)
    globalYear.addEventListener('change', () => {
      localStorage.setItem("Global Year", globalYear.value)
    })


    document.getElementById("clearAllBtn").addEventListener('click', function () {
      // Clear all input and display values 
      localStorage.removeItem("Local Time");
      localStorage.removeItem("Offset Hours");
      localStorage.removeItem("City Latitude");
      localStorage.removeItem("City Longitude");
      localStorage.removeItem("City Timezone");
      localStorage.removeItem("City Coordinates");
      localStorage.removeItem("Country Code")
      localStorage.removeItem("Country Name")
      localStorage.removeItem("City Name")
      localStorage.removeItem("WanderLast Plans");
      document.getElementById("info-toast").classList.remove("hidden")
      setTimeout(() => {
        document.getElementById("info-toast").classList.add("hidden")
      }, 3000)

      document.getElementById("countryInput").value = ""; // clear country input field
      document.getElementById("globalCity").innerHTML = ""; // clear city select options
      document.getElementById("selected-city-name").innerText = ""; // clear selected city name
      document.getElementById("selected-country-name").innerHTML = ""; // clear selected country name
      document.getElementById("selected-destination").classList.add("hidden"); // hide destination display
      // Also hide and remove the last country info from dashboard-country-info-section
      let countryInfoSection = document.getElementById("dashboard-country-info-section");
      countryInfoSection.classList.add("hidden"); // hide country info
      // Remove last child or all children

      document.getElementById("selected-country-flag").setAttribute("src", ""); // clear flag image

      // Also reset all visible data in the country info section
      document.getElementById("dashFlag").setAttribute("src", ""); // clear dashboard flag image
      document.getElementById("dashCountryName").innerHTML = ""; // clear dashboard country name
      document.getElementById("country-local-time").innerHTML = ""; // clear local time
      document.getElementById("locationCountry").setAttribute("href", "#"); // reset location link
      document.getElementById("currency").innerHTML = ""; // clear currency info
      document.getElementById("startOfWeek").innerHTML = ""; // clear start of week info
      document.getElementById("driveSide").innerHTML = ""; // clear driving side info
      document.getElementById("collingCode").innerHTML = ""; // clear calling code info
      document.getElementById("region").innerHTML = ""; // clear region info
      document.getElementById("countryArea").innerHTML = ""; // clear area info
      document.getElementById("currentPopulation").innerHTML = ""; // clear population info
      document.getElementById("currentCity").innerHTML = ""; // clear capital city info
      document.getElementById("localTime").innerHTML = ""; // clear local time zone info
      document.getElementById("countryInfo").innerHTML = ""; // clear country official name info
      document.getElementById("countryLocation").innerHTML = ""; // clear country location info
      document.getElementById("countryLanguages").innerHTML = ""; // clear languages info
      // Clear any existing intervals for local time updates
      if (window.localTimeInterval) {
        clearInterval(window.localTimeInterval);
      }
      // Special: clear neighbors if present
      var neighborsTags = document.getElementById("neighborsTags");
      if (neighborsTags) neighborsTags.innerHTML = "";
      // Update plans count
      document.getElementById("plans-count").textContent = "0";

    })

    // Set the selected city name display when a city is chosen
    citySelect.addEventListener("change", () => {
      const selectedOption = citySelect.options[citySelect.selectedIndex];
      if (selectedOption && selectedOption.value !== "") {
        document.getElementById("selected-city-name").innerText = selectedOption.value;
        localStorage.setItem("City Name", selectedOption.value);
      } else {
        document.getElementById("selected-city-name").innerText = "";
        localStorage.removeItem("City Name");
      }
    });

    // Restore UI from localStorage
    const savedCountryCode = localStorage.getItem("Country Code");
    const savedCountryName = localStorage.getItem("Country Name");
    const savedCityName = localStorage.getItem("City Name");
    const savedYear = localStorage.getItem("Global Year");

    if (savedCountryCode && savedCountryName) {
      const fullCountryValue = `${savedCountryCode.toUpperCase()} ${savedCountryName}`;
      countryInput.value = fullCountryValue;
      document.getElementById("selected-destination").setAttribute("class", "selected-destination");
      document.getElementById("selected-country-flag").setAttribute("src", `https://flagcdn.com/w80/${savedCountryCode.toLowerCase()}.png`);
      document.getElementById("selected-country-name").innerText = savedCountryName;
    }

    if (savedYear) {
      document.getElementById("global-year").value = savedYear;
    }

    if (savedCityName) {
      document.getElementById("selected-city-name").innerText = savedCityName;
    }
  })

if (citySelect.value == "") {
  document.getElementById("selected-city-name").innerText = "";

}




// Get user's local timezone
const localTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

// Format date/time for the header
function formatHeaderDate(date) {
  return date.toLocaleString("en-US", {
    timeZone: localTimeZone,
    month: "short",
    weekday: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
}

// Display local time in header
function displayLocalTime() {
  const now = new Date();
  const el = document.getElementById("current-datetime");
  if (el) {
    el.innerText = formatHeaderDate(now);
  }
  setInterval(() => {
    localStorage.removeItem("Time Header")
    localStorage.setItem("Time Header", formatHeaderDate(now))
  }, 5000);
}

// Run once when DOM is ready
document.addEventListener("DOMContentLoaded", displayLocalTime);

// Update every minute
setInterval(displayLocalTime, 60000);


