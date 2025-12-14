const API_KEY = '9ce4e604fb60ac0d34c75c5bd37deb09'; 
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';
const elements = {
    cityInput: document.getElementById('city-input'),
    searchBtn: document.getElementById('search-btn'),
    weatherDisplay: document.getElementById('weather-display'),
    errorMessage: document.getElementById('error-message'),
    cityName: document.getElementById('city-name'),
    temperature: document.getElementById('temperature'),
    description: document.getElementById('description'),
    humidity: document.getElementById('humidity'),
    windSpeed: document.getElementById('wind-speed'),
    feelsLike: document.getElementById('feels-like'),
};

const iconMap = {
    // Note: All icon classes from Font Awesome v6 need the style prefix (e.g., 'fas')
    '01d': 'fa-sun', '01n': 'fa-moon', '02d': 'fa-cloud-sun', '02n': 'fa-cloud-moon',
    '03d': 'fa-cloud', '03n': 'fa-cloud', '04d': 'fa-cloud-meatball', '04n': 'fa-cloud-meatball',
    '09d': 'fa-cloud-showers-heavy', '09n': 'fa-cloud-showers-heavy', '10d': 'fa-cloud-sun-rain',
    '10n': 'fa-cloud-moon-rain', '11d': 'fa-bolt', '11n': 'fa-bolt', '13d': 'fa-snowflake',
    '13n': 'fa-snowflake', '50d': 'fa-smog', '50n': 'fa-smog'
};

function getWeatherIcon(iconCode) {
    // Return just the specific icon class
    return iconMap[iconCode] || 'fa-question-circle'; 
}

async function fetchWeather(city) {
    const trimmedCity = city.trim();
    if (!trimmedCity) return;

    const url = `${BASE_URL}?q=${trimmedCity}&units=metric&appid=${API_KEY}`;
    elements.weatherDisplay.classList.remove('visible');
    elements.errorMessage.classList.add('d-none');
    
    // Clear previous search input, but keep the display text 
    elements.cityInput.value = ''; 

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod === 200) {
            const { name, main: { temp, feels_like, humidity }, weather, wind: { speed } } = data;
            
            elements.cityName.textContent = name;
            elements.temperature.textContent = `${Math.round(temp)}°C`;
            elements.description.textContent = weather[0].description;
            elements.humidity.textContent = `${humidity}%`;
            elements.windSpeed.textContent = `${speed} m/s`;
            elements.feelsLike.textContent = `${Math.round(feels_like)}°C`;

            // FIX: Add 'fas' (Font Awesome Solid) prefix and fixed classes
            const iconElement = document.querySelector('.current-weather i');
            const iconClass = getWeatherIcon(weather[0].icon);
            iconElement.className = `fas ${iconClass} fa-4x mb-3`; 
            
            elements.weatherDisplay.classList.add('visible');
        } else {
            // Error when the city is not found (e.g., data.cod is '404')
            elements.errorMessage.textContent = `City "${trimmedCity}" not found. Please try again.`;
            elements.errorMessage.classList.remove('d-none');
            // Hide weather display on error
            elements.weatherDisplay.classList.remove('visible'); 
        }
    } catch (error) {
        // Network or other unexpected errors
        elements.errorMessage.textContent = `An error occurred: ${error.message}`;
        elements.errorMessage.classList.remove('d-none');
        elements.weatherDisplay.classList.remove('visible'); 
    }
}

elements.searchBtn.addEventListener('click', () => fetchWeather(elements.cityInput.value));
elements.cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') elements.searchBtn.click();
});

// Initial load for a default city, making the app immediately functional.
document.addEventListener('DOMContentLoaded', () => fetchWeather('Tokyo'));