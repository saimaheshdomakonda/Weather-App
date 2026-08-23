import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { convertTemperature } from "@/lib/weather";

function formatTime(timestamp, timezone) {
    return new Date((timestamp + timezone) * 1000).toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        timeZone: "UTC",
    });
}

function WeatherCard({ weather, loading, unit }) {
    if (loading) {
        return (
            <Card className="mt-6 p-6 space-y-6">
                <Skeleton className="h-7 w-48" />

                <div className="flex items-center justify-between">
                    <div className="space-y-3">
                        <Skeleton className="h-16 w-32" />
                        <Skeleton className="h-5 w-28" />
                    </div>

                    <Skeleton className="h-28 w-28 rounded-full" />
                </div>

                <Separator />

                <div className="grid grid-cols-2 gap-4">
                    <Skeleton className="h-20 w-full" />
                    <Skeleton className="h-20 w-full" />
                    <Skeleton className="h-20 w-full" />
                    <Skeleton className="h-20 w-full" />
                </div>
            </Card>
        );
    }

    if (!weather) {
        return null;
    }

    const temperature = convertTemperature(weather.main.temp, unit);
    const feelsLike = convertTemperature(weather.main.feels_like, unit);
    const minTemp = convertTemperature(weather.main.temp_min, unit);
    const maxTemp = convertTemperature(weather.main.temp_max, unit);

    const description = weather.weather[0].description;
    const icon = weather.weather[0].icon;

    const sunrise = formatTime(weather.sys.sunrise, weather.timezone);

    const sunset = formatTime(weather.sys.sunset, weather.timezone);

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
            <div className="mt-6 flex items-center justify-between">
                <div>
                    <p className="text-6xl font-bold tracking-tight">
                        {temperature}°{unit}
                    </p>

                    <p className="mt-2 text-slate-500">
                        Feels like {feelsLike}°{unit}
                    </p>
                </div>

                <img
                    src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
                    alt={description}
                    className="h-28 w-28"
                />
            </div>

            <Separator className="my-6" />

            {/* Min / Max */}
            <div className="flex justify-center gap-8 text-sm">
                <div>
                    <p className="text-slate-500">Low</p>
                    <p className="text-lg font-semibold">
                        {minTemp}°{unit}
                    </p>
                </div>

                <div>
                    <p className="text-slate-500">High</p>
                    <p className="text-lg font-semibold">
                        {maxTemp}°{unit}
                    </p>
                </div>
            </div>

            <Separator className="my-6" />

            {/* Weather details */}
            <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-slate-100 p-4">
                    <p className="text-sm text-slate-500">Humidity</p>

                    <p className="mt-1 text-xl font-semibold">
                        {weather.main.humidity}%
                    </p>
                </div>

                <div className="rounded-xl bg-slate-100 p-4">
                    <p className="text-sm text-slate-500">Wind</p>

                    <p className="mt-1 text-xl font-semibold">
                        {weather.wind.speed} m/s
                    </p>
                </div>

                <div className="rounded-xl bg-slate-100 p-4">
                    <p className="text-sm text-slate-500">Sunrise</p>

                    <p className="mt-1 text-xl font-semibold">{sunrise}</p>
                </div>

                <div className="rounded-xl bg-slate-100 p-4">
                    <p className="text-sm text-slate-500">Sunset</p>

                    <p className="mt-1 text-xl font-semibold">{sunset}</p>
                </div>
            </div>
            
        </Card>
    );
}

export default WeatherCard;
