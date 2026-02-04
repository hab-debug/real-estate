import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer__container">
        {/* Branding */}
        <div className="footer__brand">
          <h2>PrimeEstate</h2>
          <p>Helping you find your perfect property with confidence.</p>
        </div>

        {/* Links */}
        <div className="footer__links">
          <div className="footer__section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#listings">Listings</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer__section">
            <h3>Follow Us</h3>
            <div className="footer__socials">
              <a href="#"><i className="ri-facebook-fill"></i></a>
              <a href="#"><i className="ri-instagram-line"></i></a>
              <a href="#"><i className="ri-linkedin-box-fill"></i></a>
              <a href="#"><i className="ri-twitter-fill"></i></a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer__bottom">
        <p>&copy; {new Date().getFullYear()} PrimeEstate. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
