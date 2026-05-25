import ProjectCard from "./ProjectCard";
import projectsData from "../data/projectsData";
import "../styles/portfolio.css";
import "../styles/cards.css";

function Portfolio() {
  return (
    <section id="portfolio" className="portfolio py-5">
      <div className="container">
        <h2 className="text-center fw-bold mb-5">
          Portfolio
        </h2>
        <div className="row g-4">
          {projectsData.map((project) => (
            <div
              className="col-md-6 col-lg-4"
              key={project.id}
            >
              <ProjectCard
                image={project.image}
                title={project.title}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;