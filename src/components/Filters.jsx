function Filters({ industry, setIndustry }) {
  return (
    <select value={industry} onChange={(e) => setIndustry(e.target.value)}>
      <option value="All">All Industries</option>
      <option value="Software">Software</option>
      <option value="Agriculture">Agriculture</option>
      <option value="Finance">Finance</option>
      <option value="Education">Education</option>
    </select>
  );
}

export default Filters;
