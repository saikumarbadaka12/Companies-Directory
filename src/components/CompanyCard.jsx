

// function CompanyCard({ company }) {
//   return (
//     <div className="company-card">
//       <h3>{company.name}</h3>
//       <p>Industry: {company.industry}</p>
//       <p>Location: {company.location}</p>
//       <p>Employees: {company.employees}</p>
//     </div>
//   );
// }

// export default CompanyCard;



function CompanyCard({ company }) {
  return (
    <div className="company-card card-fancy">
      <h3 className="company-title">{company.name}</h3>

      <div className="info-row">
        <span className="label">Industry:</span>
        <span className="value">{company.industry}</span>
      </div>

      <div className="info-row">
        <span className="label">Location:</span>
        <span className="value">{company.location}</span>
      </div>

      <div className="info-row">
        <span className="label">Employees:</span>
        <span className="value">{company.employees}</span>
      </div>
    </div>
  );
}

export default CompanyCard;
