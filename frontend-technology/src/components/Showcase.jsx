import "../styles/showcase.css";

function Showcase() {
  return (
    <section className="showcase text-light">
      <div className="overlay"></div>
      <div className="container">
        <div className="showcase-content text-center">
          <h1 className="display-4 fw-bold">
            Frontend <span className="text-warning">Technology</span>
          </h1>
          <p className="lead my-4">
            We build responsive modern websites and digital experiences.
          </p>
          <button className="btn btn-warning btn-lg">
            VIEW WORK
          </button>
        </div>
      </div>
    </section>
  );
}

export default Showcase;