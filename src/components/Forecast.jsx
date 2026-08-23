import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { convertTemperature } from "@/lib/weather";
function groupForecastByDay(list) {
    const days = {};

    list.forEach((item) => {
        const date = item.dt_txt.split(" ")[0];

        if (!days[date]) {
            days[date] = [];
        }

        days[date].push(item);
    });

    return days;
}

function getDayName(date) {
    return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
        weekday: "short",
    });
}

function getDailyData(entries) {
    const temperatures = entries.map((entry) => entry.main.temp);

    const minTemp = Math.round(Math.min(...temperatures));
    const maxTemp = Math.round(Math.max(...temperatures));

    const middleEntry = entries[Math.floor(entries.length / 2)];

    return {
        minTemp,
        maxTemp,
        icon: middleEntry.weather[0].icon,
        description: middleEntry.weather[0].description,
    };
}

function Forecast({ forecast, unit }) {
    if (!forecast) {
        return null;
    }

    const days = groupForecastByDay(forecast.list);

    const dailyForecasts = Object.entries(days)
        .slice(0, 5)
        .map(([date, entries]) => {
            return {
                date,
                day: getDayName(date),
                ...getDailyData(entries),
            };
        });

    return (
        <Card className="mt-6 p-6">
            <h2 className="text-xl font-semibold">5-Day Forecast</h2>

            <Separator className="my-4" />

            <div className="flex gap-4 overflow-x-auto pb-2">
                {dailyForecasts.map((day) => (
                    <div
                        key={day.date}
                        className="min-w-[120px] flex-shrink-0 rounded-xl border p-4 text-center"
                    >
                        <p className="font-semibold">{day.day}</p>

                        <img
                            src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
                            alt={day.description}
                            className="mx-auto h-16 w-16"
                        />

                        <div className="flex justify-center gap-2">
                            <span className="font-semibold">
                                {convertTemperature(day.maxTemp, unit)}°{unit}
                            </span>

                            <span className="text-slate-500">
                                {convertTemperature(day.minTemp, unit)}°{unit}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    );
}

export default Forecast;
