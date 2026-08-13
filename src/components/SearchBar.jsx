import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function SearchBar({ city, setCity, onSearch, loading }) {
    return (
        <div className="flex gap-2">
            <Input
                value={city}
                placeholder="Enter a city, eg. Hyderabad"
                onChange={(event) => setCity(event.target.value)}
                onKeyDown={(event) => {
                    if (event.key == "Enter") {
                        onSearch();
                    }
                }}
            />

            <Button onClick={onSearch} disabled={loading}>
                {loading ? "Loading..." : "Search"}
            </Button>
        </div>
    );
}

export default SearchBar;
