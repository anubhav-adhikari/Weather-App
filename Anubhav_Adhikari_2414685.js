/*   Name: Anubhav Adhikari
     ID: 2414685
*/
// Selecting DOM elements
const container = document.querySelector('.container');
const search = document.querySelector('.search-box button');
const weatherBox = document.querySelector('.weather-box');
const weatherDetails = document.querySelector('.weather-details');
const error404 = document.querySelector('.not-found');

// Function to fetch weather data
const getWeatherData = (city) => {
    // OpenWeatherMap API key
    const APIKey = '3ae851439efb5e8b278eb3f52849cd1c';

    // Fetching weather data from OpenWeatherMap API
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${APIKey}`)
        .then(response => response.json())
        .then(json => {
            // Check if the response indicates a city not found (404)
            if (json.cod == '404') {
                handleNotFound(); // Handle not found scenario
                return;
            }
            handleWeatherData(json); // Handle and update UI with weather data
        })
        .catch(error => {
            console.error('Error fetching weather data:', error);
        });
};

// Function to handle weather data and update UI
const handleWeatherData = (json) => {
    // Adjusting container height and showing/hiding elements
    container.style.height = '555px';
    weatherBox.classList.add('active');
    weatherDetails.classList.add('active');
    error404.classList.remove('active');

    // Selecting elements for displaying weather information
    const image = document.querySelector('.weather-box img');
    const temperature = document.querySelector('.weather-box .temperature');
    const description = document.querySelector('.weather-box .description');
    const cityname = document.querySelector('.weather-box .cityname');
    const humidity = document.querySelector('.weather-details .humidity span');
    const wind = document.querySelector('.weather-details .wind span');
    const pressure = document.querySelector('.weather-details .pressure span');

    // Setting weather icon based on weather condition
    switch (json.weather[0].main) {
        case 'Clear':
            image.src = 'images/clear.png';
            break;

        case 'Rain':
            image.src = 'images/rain.png';
            break;

        case 'Snow':
            image.src = 'images/snow.png';
            break;

        case 'Clouds':
            image.src = 'images/cloud.png';
            break;

        case 'Mist':
        case 'Haze':
            image.src = 'images/mist.png';
            break;

        case 'Fog':
            image.src = 'images/fog.png';
            break;

        // ... (other weather conditions)
        default:
            image.src = 'images/cloud.png';
            break;
    }

    // Updating weather information in the UI
    temperature.innerHTML = `${parseInt(json.main.temp)}<span>°C</span>`;
    description.innerHTML = `${json.weather[0].description}`;
    cityname.innerHTML = `${json.name}`;
    humidity.innerHTML = `${json.main.humidity}%`;
    wind.innerHTML = `${parseInt(json.wind.speed)}m/s`;
    pressure.innerHTML = `${json.main.pressure}hPa`;

    // Adding code to display formatted local time
    const timestamp = json.dt * 1000;
    const time = json.timezone;
    const localTime = new Date(timestamp + time * 1000);
    const localTimeString = new Intl.DateTimeFormat("en-US", {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        hour12: true,
        timeZone: 'UTC',
    }).format(localTime);

    // Update the HTML element with the formatted local time string
    document.querySelector(".date-time").innerHTML = localTimeString;
};

// Function to handle not found scenario
const handleNotFound = () => {
    // Adjusting container height and showing/hiding elements
    container.style.height = '400px';
    weatherBox.classList.remove('active');
    weatherDetails.classList.remove('active');
    error404.classList.add('active');
};

// Event listener for the search button
search.addEventListener('click', () => {
    const city = document.querySelector('.search-box input').value;

    if (city == '') {
        return; // Do nothing if the input is empty
    }

    // Fetch weather data for the entered city
    getWeatherData(city);
});

// Event listener for pressing Enter key in the input field
document.querySelector('.search-box input').addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        const city = document.querySelector('.search-box input').value;

        if (city == '') {
            return; // Do nothing if the input is empty
        }

        // Fetch weather data for the entered city
        getWeatherData(city);
    }
});

// Fetch weather data for the default city on page load
const defaultCity = 'Dhaka';
getWeatherData(defaultCity);
