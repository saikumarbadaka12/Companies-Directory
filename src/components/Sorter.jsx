function Sorter({ sortBy, setSortBy }) {
  return (
    <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
      <option value="name-asc">Name ↑</option>
      <option value="name-desc">Name ↓</option>
      <option value="employees-asc">Employees ↑</option>
      <option value="employees-desc">Employees ↓</option>
    </select>
  );
}

export default Sorter;
