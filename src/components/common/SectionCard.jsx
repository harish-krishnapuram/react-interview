function SectionCard({ title, children }) {
  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <h2 className="mb-3">{title}</h2>

        {children}
      </div>
    </div>
  );
}

export default SectionCard;