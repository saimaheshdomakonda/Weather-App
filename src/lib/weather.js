export async function getWeather(city) {
    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${
            import.meta.env.VITE_WEATHER_API_KEY
        }&units=metric`
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
    }

    return data;
}
export async function getForecast(city) {
    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${
            import.meta.env.VITE_WEATHER_API_KEY
        }&units=metric`
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Could not get forecast");
    }

    return data;
}
export function convertTemperature(celsius, unit) {
    if (unit === "F") {
        return Math.round((celsius * 9) / 5 + 32);
    }

    return Math.round(celsius);
}
