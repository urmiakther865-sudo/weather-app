// WeatherAPI ব্যবহার করে আপডেটেড কোড
const API_KEY = 'eef48821e7a14f65943161837260108'; 
const BASE_URL = 'https://api.weatherapi.com/v1/current.json';
console.log('API Key being sent:', API_KEY); 

const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherInfo = document.getElementById('weatherInfo');
const errorMsg = document.getElementById('errorMsg');

// DOM Elements for weather data
const cityName = document.getElementById('cityName');
const currentDate = document.getElementById('currentDate');
const weatherIcon = document.getElementById('weatherIcon');
const temperature = document.getElementById('temperature');
const condition = document.getElementById('condition');
const windSpeed = document.getElementById('windSpeed');
const humidity = document.getElementById('humidity');
const pressure = document.getElementById('pressure');

// Event Listeners
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeather(city);
    } else {
        showError('Please enter a city name!');
    }
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});

// Fetch weather data from WeatherAPI
async function getWeather(city) {
    try {
        hideError();
        weatherInfo.classList.remove('active');

        const url = `${BASE_URL}?key=${API_KEY}&q=${city}&aqi=no`;
        console.log('Fetching weather for:', city); // Debugging

        const response = await fetch(url);

        if (!response.ok) {
            if (response.status === 400) {
                throw new Error('City not found! Please check the spelling.');
            } else if (response.status === 401) {
                throw new Error('Invalid API key. Please check your API key.');
            } else {
                throw new Error('Failed to fetch weather data. Please try again.');
            }
        }

        const data = await response.json();
        console.log('Weather Data:', data); // Debugging
        displayWeather(data);
        cityInput.value = '';
    } catch (error) {
        showError(error.message);
    }
}

// Display weather data
function displayWeather(data) {
    // City name with country
    cityName.textContent = `${data.location.name}, ${data.location.country}`;

    // Current date
    const now = new Date();
    currentDate.textContent = now.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Weather icon (Font Awesome)
    const iconCode = data.current.condition.icon;
    weatherIcon.className = `fas ${getIconClass(iconCode)}`;

    // Temperature (Celsius)
    temperature.textContent = `${Math.round(data.current.temp_c)}°C`;

    // Weather condition
    condition.textContent = data.current.condition.text;

    // Extra details
    windSpeed.textContent = `${Math.round(data.current.wind_kph)} km/h`;
    humidity.textContent = `${data.current.humidity}%`;
    pressure.textContent = `${data.current.pressure_mb} hPa`;

    // Show weather card with animation
    weatherInfo.classList.add('active');
}

// Map WeatherAPI icon codes to Font Awesome icons
function getIconClass(iconCode) {
    const iconMap = {
        'day/113': 'fa-sun',
        'night/113': 'fa-moon',
        'day/116': 'fa-cloud-sun',
        'night/116': 'fa-cloud-moon',
        'day/119': 'fa-cloud',
        'night/119': 'fa-cloud',
        'day/122': 'fa-cloud',
        'night/122': 'fa-cloud',
        'day/143': 'fa-smog',
        'night/143': 'fa-smog',
        'day/176': 'fa-cloud-rain',
        'night/176': 'fa-cloud-rain',
        'day/179': 'fa-cloud-snow',
        'night/179': 'fa-cloud-snow',
        'day/182': 'fa-cloud-sleet',
        'night/182': 'fa-cloud-sleet',
        'day/185': 'fa-cloud-sleet',
        'night/185': 'fa-cloud-sleet',
        'day/200': 'fa-bolt',
        'night/200': 'fa-bolt',
        'day/227': 'fa-snowflake',
        'night/227': 'fa-snowflake',
        'day/230': 'fa-snowflake',
        'night/230': 'fa-snowflake',
        'day/248': 'fa-smog',
        'night/248': 'fa-smog',
        'day/260': 'fa-smog',
        'night/260': 'fa-smog',
        'day/263': 'fa-cloud-rain',
        'night/263': 'fa-cloud-rain',
        'day/266': 'fa-cloud-rain',
        'night/266': 'fa-cloud-rain',
        'day/281': 'fa-cloud-drizzle',
        'night/281': 'fa-cloud-drizzle',
        'day/284': 'fa-cloud-rain',
        'night/284': 'fa-cloud-rain',
        'day/293': 'fa-cloud-rain',
        'night/293': 'fa-cloud-rain',
        'day/296': 'fa-cloud-rain',
        'night/296': 'fa-cloud-rain',
        'day/299': 'fa-cloud-rain',
        'night/299': 'fa-cloud-rain',
        'day/302': 'fa-cloud-showers-heavy',
        'night/302': 'fa-cloud-showers-heavy',
        'day/305': 'fa-cloud-showers-heavy',
        'night/305': 'fa-cloud-showers-heavy',
        'day/308': 'fa-cloud-showers-heavy',
        'night/308': 'fa-cloud-showers-heavy',
        'day/311': 'fa-cloud-rain',
        'night/311': 'fa-cloud-rain',
        'day/314': 'fa-cloud-showers-heavy',
        'night/314': 'fa-cloud-showers-heavy',
        'day/317': 'fa-cloud-rain',
        'night/317': 'fa-cloud-rain',
        'day/320': 'fa-cloud-snow',
        'night/320': 'fa-cloud-snow',
        'day/323': 'fa-cloud-snow',
        'night/323': 'fa-cloud-snow',
        'day/326': 'fa-cloud-snow',
        'night/326': 'fa-cloud-snow',
        'day/329': 'fa-cloud-snow',
        'night/329': 'fa-cloud-snow',
        'day/332': 'fa-cloud-snow',
        'night/332': 'fa-cloud-snow',
        'day/335': 'fa-cloud-snow',
        'night/335': 'fa-cloud-snow',
        'day/338': 'fa-cloud-snow',
        'night/338': 'fa-cloud-snow',
        'day/350': 'fa-cloud-sleet',
        'night/350': 'fa-cloud-sleet',
        'day/353': 'fa-cloud-rain',
        'night/353': 'fa-cloud-rain',
        'day/356': 'fa-cloud-rain',
        'night/356': 'fa-cloud-rain',
        'day/359': 'fa-cloud-rain',
        'night/359': 'fa-cloud-rain',
        'day/362': 'fa-cloud-sleet',
        'night/362': 'fa-cloud-sleet',
        'day/365': 'fa-cloud-sleet',
        'night/365': 'fa-cloud-sleet',
        'day/368': 'fa-cloud-snow',
        'night/368': 'fa-cloud-snow',
        'day/371': 'fa-cloud-snow',
        'night/371': 'fa-cloud-snow',
        'day/374': 'fa-cloud-sleet',
        'night/374': 'fa-cloud-sleet',
        'day/377': 'fa-cloud-sleet',
        'night/377': 'fa-cloud-sleet',
        'day/386': 'fa-bolt',
        'night/386': 'fa-bolt',
        'day/389': 'fa-bolt',
        'night/389': 'fa-bolt',
        'day/392': 'fa-bolt',
        'night/392': 'fa-bolt',
        'day/395': 'fa-bolt',
        'night/395': 'fa-bolt'
    };
    
    // Extract icon code from URL
    const match = iconCode.match(/(day|night)\/(\d+)/);
    if (match) {
        const key = `${match[1]}/${match[2]}`;
        return iconMap[key] || 'fa-cloud';
    }
    return 'fa-cloud';
}

// Show error message
function showError(message) {
    errorMsg.textContent = message;
    errorMsg.classList.add('show');
    weatherInfo.classList.remove('active');
}

// Hide error message
function hideError() {
    errorMsg.classList.remove('show');
}

// Load default city on page load
window.addEventListener('DOMContentLoaded', () => {
    getWeather('Dhaka');
});