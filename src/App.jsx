import Forecast from "@/components/Forecast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { getWeather, getForecast } from "@/lib/weather";
import { Card } from "@/components/ui/card";
import { useState } from "react";
import SearchBar from "@/components/SearchBar";
import WeatherCard from "@/components/WeatherCard";
import { Button } from "@/components/ui/button";
import EmptyState from "@/components/EmptyState";

function App() {
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);
    const [forecast, setForecast] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [unit, setUnit] = useState("C");

    async function handleSearch() {
        if (!city.trim()) {
            setError("Please enter a city");
            return;
        }

        setLoading(true);
        setError("");

        try {
            const [weatherData, forecastData] = await Promise.all([
                getWeather(city),
                getForecast(city),
            ]);

            console.log("Forecast:", forecastData);

            setWeather(weatherData);
            setForecast(forecastData);
        } catch (error) {
            setError(error.message);
            setWeather(null);
            setForecast(null);
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="min-h-screen bg-sky-100 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <Card className="p-6">
                    <h1 className="text-5xl font-bold text-slate-900 mb-6">
                        Weather App
                    </h1>

                    <SearchBar
                        city={city}
                        setCity={setCity}
                        onSearch={handleSearch}
                        loading={loading}
                    />

                    {error && (
                        <Alert variant="destructive" className="mt-4">
                            <AlertTitle>Something went wrong</AlertTitle>
                            <AlertDescription>{error}</AlertDescription>
                        </Alert>
                    )}
                    <Button
                        variant="outline"
                        onClick={() => setUnit(unit === "C" ? "F" : "C")}
                    >
                        °{unit}
                    </Button>
                </Card>

                <WeatherCard weather={weather} loading={loading} unit={unit} />
                <Forecast forecast={forecast} unit={unit} />
                {!weather && !loading && !error && <EmptyState />}
            </div>
        </main>
    );
}

export default App;
