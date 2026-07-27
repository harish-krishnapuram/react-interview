function TopicHeader({ title, description }) {
  return (
    <div className="text-center mb-5">

      <h1 className="fw-bold text-primary">
        {title}
      </h1>

      <p className="lead text-muted">
        {description}
      </p>

    </div>
  );
}

export default TopicHeader;