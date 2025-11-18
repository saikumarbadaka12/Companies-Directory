import { useState, useEffect } from "react";
import companiesData from "./data/companies.json";

import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import Filters from "./components/Filters";
import Sorter from "./components/Sorter";
import CompanyCard from "./components/CompanyCard";
import Pagination from "./components/Pagination";
import TableView from "./components/TableView";

function App() {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState("");
  const [industry, setIndustry] = useState("All");
  const [view, setView] = useState("cards"); // cards | table
  const [sortBy, setSortBy] = useState("name-asc");

  const [page, setPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    setCompanies(companiesData);
  }, []);

  // 🔍 Search filter
  const filtered = companies
    .filter((c) => c.name.toLowerCase().includes(search.toLowerCase()))
    .filter((c) => (industry === "All" ? true : c.industry === industry))
    .sort((a, b) => {
      if (sortBy === "name-asc") return a.name.localeCompare(b.name);
      if (sortBy === "name-desc") return b.name.localeCompare(a.name);
      if (sortBy === "employees-asc") return a.employees - b.employees;
      if (sortBy === "employees-desc") return b.employees - a.employees;
    });

  const start = (page - 1) * itemsPerPage;
  const paginated = filtered.slice(start, start + itemsPerPage);

  return (
    <div className="app-container">
      <Navbar view={view} setView={setView} />

      <div className="controls">
        <SearchBar search={search} setSearch={setSearch} />
        <Filters industry={industry} setIndustry={setIndustry} />
        <Sorter sortBy={sortBy} setSortBy={setSortBy} />
      </div>

      {view === "cards" && (
        <div className="cards-container">
          {paginated.map((c) => (
            <CompanyCard key={c.id} company={c} />
          ))}
        </div>
      )}

      {view === "table" && <TableView data={paginated} />}

      <Pagination
        page={page}
        total={filtered.length}
        perPage={itemsPerPage}
        setPage={setPage}
      />
    </div>
  );
}

export default App;
