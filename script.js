// Static weather data array
const weatherData = [
    {
        location: "New York, NY",
        temperature: "72°F",
        condition: "Sunny",
        icon: "☀️",
        feelsLike: "75°F",
        humidity: "65%",
        windSpeed: "8 mph",
        bgClass: "sunny"
    },
    {
        location: "Los Angeles, CA",
        temperature: "68°F",
        condition: "Cloudy",
        icon: "☁️",
        feelsLike: "70°F",
        humidity: "72%",
        windSpeed: "5 mph",
        bgClass: "cloudy"
    },
    {
        location: "Seattle, WA",
        temperature: "58°F",
        condition: "Rainy",
        icon: "🌧️",
        feelsLike: "60°F",
        humidity: "85%",
        windSpeed: "12 mph",
        bgClass: "rainy"
    },
    {
        location: "Miami, FL",
        temperature: "82°F",
        condition: "Stormy",
        icon: "⛈️",
        feelsLike: "88°F",
        humidity: "78%",
        windSpeed: "18 mph",
        bgClass: "stormy"
    },
    {
        location: "Denver, CO",
        temperature: "35°F",
        condition: "Snowy",
        icon: "❄️",
        feelsLike: "30°F",
        humidity: "55%",
        windSpeed: "10 mph",
        bgClass: "snowy"
    },
    {
        location: "San Francisco, CA",
        temperature: "62°F",
        condition: "Foggy",
        icon: "🌫️",
        feelsLike: "64°F",
        humidity: "90%",
        windSpeed: "6 mph",
        bgClass: "foggy"
    },
    {
        location: "Chicago, IL",
        temperature: "65°F",
        condition: "Partly Cloudy",
        icon: "⛅",
        feelsLike: "67°F",
        humidity: "68%",
        windSpeed: "9 mph",
        bgClass: "partly-cloudy"
    },
    {
        location: "Phoenix, AZ",
        temperature: "95°F",
        condition: "Sunny",
        icon: "☀️",
        feelsLike: "98°F",
        humidity: "25%",
        windSpeed: "7 mph",
        bgClass: "sunny"
    }
];

// Get current date
function getCurrentDate() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return now.toLocaleDateString('en-US', options);
}

// Update weather card with new data
function updateWeatherCard(data) {
    document.getElementById('location').textContent = data.location;
    document.getElementById('temperature').textContent = data.temperature;
    document.getElementById('condition').textContent = data.condition;
    document.getElementById('weatherIcon').textContent = data.icon;
    document.getElementById('feelsLike').textContent = data.feelsLike;
    document.getElementById('humidity').textContent = data.humidity;
    document.getElementById('windSpeed').textContent = data.windSpeed;
    document.getElementById('date').textContent = getCurrentDate();
    
    // Update background color based on condition
    const body = document.body;
    // Remove all weather classes
    body.classList.remove('sunny', 'cloudy', 'rainy', 'stormy', 'snowy', 'foggy', 'partly-cloudy');
    // Add new class
    body.classList.add(data.bgClass);
    
    // Add animation effect to card
    const card = document.getElementById('weatherCard');
    card.style.animation = 'none';
    setTimeout(() => {
        card.style.animation = 'fadeIn 0.5s ease';
    }, 10);
}

// Get random weather data
function getRandomWeather() {
    const randomIndex = Math.floor(Math.random() * weatherData.length);
    return weatherData[randomIndex];
}

// Initialize with first weather data
let currentIndex = 0;
updateWeatherCard(weatherData[currentIndex]);

// Refresh button event listener
document.getElementById('refreshBtn').addEventListener('click', function() {
    // Get a different random weather (avoid showing the same one)
    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * weatherData.length);
    } while (newIndex === currentIndex && weatherData.length > 1);
    
    currentIndex = newIndex;
    updateWeatherCard(weatherData[currentIndex]);
    
    // Add button animation
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
        this.style.transform = 'scale(1)';
    }, 150);
});



