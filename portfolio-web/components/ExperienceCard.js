export function ExperienceCard({ title, institution, period, description, responsibilities }) {
  return (
    <div className="card experience-card">
      <h3>{title}</h3>
      <p className="institution text-italic">{institution}</p>
      <p className="period">{period}</p>
      
      {description && <p className="description">{description}</p>}
      
      {responsibilities && (
        <ul>
          {responsibilities.map((res, index) => (
            <li key={index}>{res}</li>
          ))}
        </ul>
      )}
    </div>
  );
}