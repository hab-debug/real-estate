import "./Listings.css";
import house1 from "../../assets/house-1.jpg";
import house2 from "../../assets/house-2.jpg";
import house3 from "../../assets/house-3.jpg";

const properties = [
  {
    id: 1,
    title: "Luxury Family Home",
    location: "Lekki, Lagos",
    price: "₦120,000,000",
    image: house1,
  },
  {
    id: 2,
    title: "Modern Apartment",
    location: "Victoria Island, Lagos",
    price: "₦85,000,000",
    image: house2,
  },
  {
    id: 3,
    title: "Cozy Duplex",
    location: "Ikoyi, Lagos",
    price: "₦150,000,000",
    image: house3,
  },
];

const Listings = () => {
  return (
    <section className="listings" id="listings">
      <div className="container">
        <div className="listings__header">
          <h2>Featured Listings</h2>
          <p>Explore premium properties in prime locations.</p>
        </div>

        <div className="listings__grid">
          {properties.map((property) => (
            <div className="listing__card" key={property.id}>
              <div className="listing__image">
                <img src={property.image} alt={property.title} />
              </div>

              <div className="listing__content">
                <h3>{property.title}</h3>

                <p className="listing__location">
                  <i className="ri-map-pin-line"></i>
                  {property.location}
                </p>

                <div className="listing__footer">
                  <span className="listing__price">
                    {property.price}
                  </span>
                  <a href="#contact" className="listing__btn">
                    View Details
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Listings;
