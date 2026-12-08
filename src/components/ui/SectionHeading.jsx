export default function SectionHeading({ code, title, description, id }) {
  return (
    <div className="section-heading">
      <span className="section-code">{code}</span>
      <div className="section-heading-copy">
        <h2 id={id}>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}
