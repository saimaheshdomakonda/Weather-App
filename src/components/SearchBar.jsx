import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function SearchBar({ city, setCity, onSearch, loading }) {
    function handleSubmit(event) {
        event.preventDefault();
        onSearch();
    }

    return (
        <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
                value={city}
                placeholder="Enter a city, eg. Hyderabad"
                onChange={(event) => setCity(event.target.value)}
            />

            <Button type="submit" disabled={loading}>
                {loading ? "Loading..." : "Search"}
            </Button>
        </form>
    );
}

export default SearchBar;
