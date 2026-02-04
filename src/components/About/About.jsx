import "./About.css";
import aboutImage from "../../assets/about.jpg";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about__container container">
        {/* Image */}
        <div className="about__image">
          <img src={aboutImage} alt="Real estate consultation" />
        </div>

        {/* Content */}
        <div className="about__content">
          <h2>Trusted Real Estate Experts</h2>

          <p>
            With years of experience in the real estate market, we help clients
            find properties that match their lifestyle, budget, and long-term
            goals.
          </p>

          <p>
            Our approach is built on transparency, deep local market knowledge,
            and personalized service.
          </p>

          <div className="about__stats">
            <div className="stat">
              <h3>500+</h3>
              <span>Properties Sold</span>
            </div>

            <div className="stat">
              <h3>12+</h3>
              <span>Years Experience</span>
            </div>

            <div className="stat">
              <h3>98%</h3>
              <span>Client Satisfaction</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
