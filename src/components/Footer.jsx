import {Link} from 'react-router-dom';
import '../style/Footer.css';

 function Footer() {
  return (
    <footer className="footer-section">
      
      {/* Final Action Call */}
      <div className="final-cta-container">
        <h2 className="cta-main-title">READY TO TASTE THE DIFFERENCE?</h2>
        <Link to="/contact">
        <button className="cta-final-btn">PLACE YOUR ORDER NOW </button>
        </Link>
      </div>

      {/* Bottom Copyright & Links Bar */}
      <div className="bottom-bar">
        <div className="bottom-bar-container">
          <p className="copyright-text">&copy; 2026 Nifa's Kitchen. All rights reserved.</p>
          <div className="footer-links">
            <a href="/privacy" className="footer-link">Privacy Policy</a>
            <span className="footer-link-divider">|</span>
            <a href="/terms" className="footer-link">Terms</a>
          </div>
        </div>
      </div>

    </footer>
  );
}

export default Footer;
