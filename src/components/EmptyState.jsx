import { Card } from "@/components/ui/card";

function EmptyState() {
    return (
        <Card className="mt-6 p-8 text-center">
            <div className="text-6xl">🌤️</div>

            <h2 className="mt-4 text-xl font-semibold">Search for a city</h2>

            <p className="mt-2 text-sm text-slate-500">
                Enter a city above to see the current weather and 5-day
                forecast.
            </p>
        </Card>
    );
}

export default EmptyState;
