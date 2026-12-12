import "./Home.css";
import { Link } from "react-router-dom";
import Header from "../../Componates/Header/Header";
import Footer from "../../Componates/Footer/Footer";
import ServiceCard from "../../Componates/ServiceCard/ServiceCard";
import services from "../../Utils/Services";
import phone from "../../assets/phone.svg";

function Home() {
  return (
    <div className="home">
      <Header />
      <main>
        <section className="home__hero">
          <div className="home__hero-content">
            <p className="home__eyebrow">E.R. Automotive Clinic · Vidor, TX</p>
            <h1 className="home__hero-text">Your Vehicle,<br /><span>Our Priority.</span></h1>
            <p className="home__hero-description">Quality automotive care to help keep your vehicle running smoothly.</p>
            <a href="tel:4095291390" className="home__hero-btn-text">
              <img className="home__hero-btn-icon" src={phone} alt="" /> Call (409) 529-1390
            </a>
          </div>
        </section>

        <section className="home__service" aria-labelledby="services-title">
          <div className="home__section-heading">
            <p className="home__eyebrow">Here for the road ahead</p>
            <h2 id="services-title">Our Services</h2>
            <p>From routine maintenance to repairs, we're here to help care for your vehicle.</p>
          </div>
          <div className="home__service-cards">
            {services.map((service) => (
              <ServiceCard key={service.id} name={service.name} description={service.description} img={service.img} />
            ))}
          </div>
        </section>

        <section className="home__about" aria-labelledby="about-title">
          <div>
            <p className="home__eyebrow">Your local automotive clinic</p>
            <h2 id="about-title">Care you can count on.</h2>
          </div>
          <div>
            <p>We're dedicated to providing automotive service that helps you get back on the road.</p>
            <Link to="/about" className="home__about-link">Learn more about us <span aria-hidden="true">→</span></Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default Home;
