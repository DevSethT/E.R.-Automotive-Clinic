import './Footer.css';
import location from '../../assets/location.svg';
import email from '../../assets/email.svg';
import phone from '../../assets/phone.svg';
import facebook from '../../assets/facebook.svg';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__brand">
        <strong>E.R. Automotive Clinic</strong>
        <p>Your vehicle is our priority.</p>
      </div>
      <div className="footer__contact">
        <a href="https://maps.app.goo.gl/tutG5StSgCy257Su6"><img src={location} alt="" />2730 HWY 12 STE #1, Vidor, TX</a>
        <a href="mailto:info@erautomotiveclinic.com"><img src={email} alt="" />info@erautomotiveclinic.com</a>
        <a href="tel:4095291390"><img src={phone} alt="" />(409) 529-1390</a>
        <a href="https://www.facebook.com/p/ER-Automotive-Clinic-61575652611002/"><img src={facebook} alt="" />Facebook Page</a>
      </div>
      <p className="footer__copyright">&copy; {new Date().getFullYear()} E.R. Automotive Clinic. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
