function SearchBar({ searchTerm, onSearchChange }) {

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search by student name or register number..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  )
}

export default SearchBar