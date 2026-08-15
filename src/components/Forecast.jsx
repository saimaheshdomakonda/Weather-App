import { Card } from "@/components/ui/card";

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

function Forecast({ forecast }) {
    if (!forecast) {
        return null;
    }

    const days = groupForecastByDay(forecast.list);

    const dailyForecasts = Object.entries(days).slice(0, 5);

    return (
        <Card className="mt-6 p-6">
            <h2 className="text-xl font-semibold mb-4">5-Day Forecast</h2>

            <div className="space-y-4">
                {dailyForecasts.map(([date, entries]) => (
                    <div key={date}>
                        <p className="font-semibold">{date}</p>

                        <p>{Math.round(entries[0].main.temp)}°C</p>
                    </div>
                ))}
            </div>
        </Card>
    );
}

export default Forecast;
