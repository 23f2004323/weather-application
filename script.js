const countries = [
  "United States", "India", "Canada", "Australia", "Germany",
  "France", "Brazil", "Japan", "China", "Russia", "South Africa"
];

const apiKey = '4a362ebe9686f198f66d98a24da86c4e'; // Replace with your OpenWeatherMap API key

const input = document.getElementById('locationInput');
const suggestions = document.getElementById('suggestions');
const result = document.getElementById('weatherResult');

// Autocomplete dropdown
input.addEventListener('input', () => {
  const val = input.value.toLowerCase();
  suggestions.innerHTML = '';
  if (val) {
    const filtered = countries.filter(country => country.toLowerCase().includes(val));
    filtered.forEach(country => {
      const li = document.createElement('li');
      li.textContent = country;
      li.onclick = () => {
        input.value = country;
        suggestions.innerHTML = '';
      };
      suggestions.appendChild(li);
    });
  }
});

// Fetch weather
async function getWeather() {
  const location = input.value;
  if (!location) {
    alert("Please select a location");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=metric`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod !== 200) {
      result.innerHTML = `<p>Error: ${data.message}</p>`;
      return;
    }

    const html = `
      <h2>Weather in ${data.name}</h2>
      <p><strong>Temperature:</strong> ${data.main.temp} °C</p>
      <p><strong>Description:</strong> ${data.weather[0].description}</p>
      <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
      <p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>
      <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="Weather icon"/>
    `;
    result.innerHTML = html;
  } catch (error) {
    result.innerHTML = `<p>Failed to fetch weather data. Please try again.</p>`;
  }
}
