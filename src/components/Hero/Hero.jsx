import "./Hero.css";
import heroImage from "../../assets/hero.jpg";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero__container container">
        {/* Content */}
        <div className="hero__content">
          <h1>
            Find Your <span>Perfect Home</span> With Confidence
          </h1>

          <p>
            Discover premium properties in prime locations. We help you buy,
            rent, and invest in real estate with ease and trust.
          </p>

          <div className="hero__buttons">
            <a href="#listings" className="btn btn-primary">
              Browse Listings
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Agent
            </a>
          </div>
        </div>

        {/* Image */}
        <div className="hero__image">
           <img
        src={heroImage}
        alt="test"
        style={{ width: "400px", border: "2px solid red" }}
      />
        </div>
      </div>
    </section>
  );
};

export default Hero;
