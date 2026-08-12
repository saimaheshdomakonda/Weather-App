import { Card } from "@/components/ui/card";

function WeatherCard({ weather }) {
    if (!weather) {
        return null;
    }

    return (
        <Card className="mt-6 p-6">
            <h2 className="text-2xl font-semibold">{weather.name}</h2>

            <p className="text-5xl font-bold mt-2">
                {Math.round(weather.main.temp)}°C
            </p>

            <p className="text-slate-600 capitalize mt-2">
                {weather.weather[0].description}
            </p>

            <div className="mt-4 space-y-2">
                <p>Feels like: {Math.round(weather.main.feels_like)}°C</p>

                <p>Humidity: {weather.main.humidity}%</p>

                <p>Wind: {weather.wind.speed} m/s</p>
            </div>
        </Card>
    );
}

export default WeatherCard;
