import { Card } from "@/components/ui/card";

function WeatherCard({ weather }) {
    if (!weather) {
        return null;
    }

    const temperature = Math.round(weather.main.temp);
    const feelsLike = Math.round(weather.main.feels_like);
    const minTemp = Math.round(weather.main.temp_min);
    const maxTemp = Math.round(weather.main.temp_max);

    const description = weather.weather[0].description;
    const icon = weather.weather[0].icon;

    return (
        <Card className="mt-6 p-6">
            {/* Location */}
            <div>
                <h2 className="text-2xl font-semibold">
                    {weather.name}, {weather.sys.country}
                </h2>

                <p className="text-slate-500 capitalize">{description}</p>
            </div>

            {/* Main weather */}
            <div className="flex items-center justify-between mt-6">
                <div>
                    <p className="text-6xl font-bold">{temperature}°C</p>

                    <p className="text-slate-500 mt-2">
                        Feels like {feelsLike}°C
                    </p>
                </div>

                <img
                    src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
                    alt={description}
                    className="w-24 h-24"
                />
            </div>

            {/* Min / Max */}
            <div className="flex gap-6 mt-6 text-sm">
                <p>
                    Min: <span className="font-semibold">{minTemp}°C</span>
                </p>

                <p>
                    Max: <span className="font-semibold">{maxTemp}°C</span>
                </p>
            </div>

            {/* Additional information */}
            <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="rounded-lg bg-slate-100 p-4">
                    <p className="text-sm text-slate-500">Humidity</p>

                    <p className="text-xl font-semibold">
                        {weather.main.humidity}%
                    </p>
                </div>

                <div className="rounded-lg bg-slate-100 p-4">
                    <p className="text-sm text-slate-500">Wind</p>

                    <p className="text-xl font-semibold">
                        {weather.wind.speed} m/s
                    </p>
                </div>
            </div>
        </Card>
    );
}

export default WeatherCard;
