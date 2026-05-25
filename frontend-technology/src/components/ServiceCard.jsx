function ServiceCard({ icon, title, desc }) {
  return (
    <div className="service-card text-center">
      <i className={`bi ${icon}`}></i>
      <h4>{title}</h4>
      <p>{desc}</p>
    </div>
  );
}

export default ServiceCard;