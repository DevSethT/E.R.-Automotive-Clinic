import './AboutUs.css';
import Header from '../../Componates/Header/Header';
import Footer from '../../Componates/Footer/Footer';
import EmployeeCard from '../../Componates/EmployeeCard/EmployeeCard';
import team from '../../Utils/Team';

function AboutUs() {
  return (
    <div className="aboutus">
      <Header />
      <main>
        <section className="aboutus__hero">
          <p className="aboutus__eyebrow">E.R. Automotive Clinic</p>
          <h1>About Us</h1>
          <p>We're dedicated to providing automotive service that helps you get back on the road.</p>
        </section>
        <section className="aboutus__meet" aria-labelledby="team-title">
          <p className="aboutus__eyebrow">The people behind the work</p>
          <h2 id="team-title">Meet Our Team</h2>
          <div className="aboutus__meet-container">
            {team.map((employee) => (
              <EmployeeCard key={employee.id} {...employee} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default AboutUs;
