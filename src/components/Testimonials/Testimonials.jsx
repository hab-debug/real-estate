import "./Testimonials.css";
import person1 from "../../assets/person-1.jpg";
import person2 from "../../assets/person-2.jpg";
import person3 from "../../assets/person-3.jpg";

const testimonialsData = [
  {
    id: 1,
    name: "John Doe",
    role: "Investor",
    text:
      "PrimeEstate helped me find the perfect investment property. The process was smooth and professional.",
    avatar: person1,
  },
  {
    id: 2,
    name: "Jane Smith",
    role: "Home Buyer",
    text:
      "I found my dream home in Lekki thanks to their expert guidance. Highly recommended!",
    avatar: person2,
  },
  {
    id: 3,
    name: "Samuel Ade",
    role: "Renter",
    text:
      "The rental process was transparent and stress-free. I felt confident every step of the way.",
    avatar: person3,
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="testimonials__header">
          <h2>What Our Clients Say</h2>
          <p>Real stories from people who trusted us.</p>
        </div>

        <div className="testimonials__grid">
          {testimonialsData.map((testimonial) => (
            <div className="testimonial__card" key={testimonial.id}>
              <p className="testimonial__text">
                “{testimonial.text}”
              </p>

              <div className="testimonial__profile">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                />
                <div>
                  <h3>{testimonial.name}</h3>
                  <span>{testimonial.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
