import "../../App.css"

export default function Search({search, setSearch, handleSearch}) {
    
    return (
      <div className="search-engine">
        <input
          type="text"
          className="city-search"
          name="search"
          placeholder="Search for a place..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="search-btn" onClick={handleSearch}>
          Search
        </button>
      </div>
    );
}