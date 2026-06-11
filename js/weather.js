/**
 * Weather Module
 * Demonstrates Promises, Async/Await, Fetch API, and Browser APIs (Geolocation)
 */

// Helper function to get coordinates wrapped in a Promise
const getCoordinates = () => {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject(new Error('Geolocation is not supported by your browser'));
        } else {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    resolve({
                        lat: position.coords.latitude,
                        lon: position.coords.longitude
                    });
                },
                (error) => {
                    reject(error);
                }
            );
        }
    });
};

// Weather mapping function using WMO codes
const getWeatherDescription = (code) => {
    const codes = {
        0: 'Clear sky',
        1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast',
        45: 'Fog', 48: 'Depositing rime fog',
        51: 'Light drizzle', 53: 'Moderate drizzle', 55: 'Dense drizzle',
        61: 'Slight rain', 63: 'Moderate rain', 65: 'Heavy rain',
        71: 'Slight snow', 73: 'Moderate snow', 75: 'Heavy snow',
        95: 'Thunderstorm'
    };
    return codes[code] || 'Unknown';
};

/**
 * Async function to fetch weather data using Fetch API
 */
export const fetchWeather = async () => {
    try {
        // 1. Await coordinates
        const coords = await getCoordinates();
        
        // 2. Fetch data from Open-Meteo (Free API, no key required)
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // 3. Process and return relevant data
        return {
            temperature: data.current_weather.temperature,
            windspeed: data.current_weather.windspeed,
            description: getWeatherDescription(data.current_weather.weathercode),
            error: null
        };

    } catch (error) {
        console.error("Failed to fetch weather:", error);
        return {
            error: error.message
        };
    }
};
