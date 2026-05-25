function ProjectCard({ image, title }) {
  return (
    <div className="project-card">
      <img src={image} alt={title} />

      <div className="project-overlay">
        <h4>{title}</h4>
      </div>
    </div>
  );
}

export default ProjectCard;