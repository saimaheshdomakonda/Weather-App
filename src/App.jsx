import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { getWeather } from "@/lib/weather";
import { Card } from "@/components/ui/card";
import { useState } from "react";
import SearchBar from "@/components/SearchBar";
import WeatherCard from "@/components/WeatherCard";

function App() {
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleSearch() {
        if (!city.trim()) {
            setError("Please enter a city");
            return;
        }

        setLoading(true);
        setError("");

        try {
            const data = await getWeather(city);

            setWeather(data);
        } catch (error) {
            setError(error.message);
            setWeather(null);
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
                </Card>

                <WeatherCard weather={weather} loading={loading} />
            </div>
        </main>
    );
}

export default App;
