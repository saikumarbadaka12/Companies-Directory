function TableView({ data }) {
  return (
    <table className="company-table">
      <thead>
        <tr>
          <th>Company Name</th>
          <th>Industry</th>
          <th>Location</th>
          <th>Employees</th>
        </tr>
      </thead>
      <tbody>
        {data.map((c) => (
          <tr key={c.id}>
            <td>{c.name}</td>
            <td>{c.industry}</td>
            <td>{c.location}</td>
            <td>{c.employees}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TableView;
