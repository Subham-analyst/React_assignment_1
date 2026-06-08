function SearchBar({ search, onSearchChange }) {
  return (
    <div>
      <h2>Search Student</h2>
      <input
        placeholder="Search by name..."
        value={search}
        onChange={e => onSearchChange(e.target.value)}
      />
    </div>
  )
}

export default SearchBar
