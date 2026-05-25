import ServiceCard from "./ServiceCard";
import servicesData from "../data/servicesData";
import "../styles/services.css";
import "../styles/cards.css";

function Services() {
  return (
    <section id="services" className="services py-5">
      <div className="container">
        <h2 className="text-center fw-bold mb-5">
          Our Services
        </h2>
        <div className="row g-4">
          {servicesData.map((service) => (
            <div
              className="col-md-6 col-lg-3"
              key={service.id}
            >
              <ServiceCard
                icon={service.icon}
                title={service.title}
                desc={service.desc}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;