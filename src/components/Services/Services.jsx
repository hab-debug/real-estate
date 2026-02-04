import "./Services.css";

const servicesData = [
  {
    id: 1,
    icon: "ri-home-4-line",
    title: "Buy a Property",
    description:
      "Explore premium listings and find your dream home easily and securely.",
  },
  {
    id: 2,
    icon: "ri-building-4-line",
    title: "Sell Your Property",
    description:
      "Get your property in front of serious buyers and sell fast at the best price.",
  },
  {
    id: 3,
    icon: "ri-key-2-line",
    title: "Rent a Property",
    description:
      "Find rental homes or apartments in prime locations with transparent pricing.",
  },
];

const Services = () => {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="services__header">
          <h2>Our Services</h2>
          <p>
            We provide comprehensive real estate solutions for buying, selling,
            and renting properties.
          </p>
        </div>

        <div className="services__grid">
          {servicesData.map((service) => (
            <div className="service__card" key={service.id}>
              <i className={`service__icon ${service.icon}`}></i>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
