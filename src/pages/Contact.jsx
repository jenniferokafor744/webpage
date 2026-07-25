import React, {useRef} from 'react';
import emailjs from '@emailjs/browser';
import '../style/contact.css';

export default function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendEmail = (e) => {
      e.preventDefault();

      emailjs.sendForm(
        'YOUR_SERVICE_ID',
        'YOUR_TEMPLATE_ID',
        'YOUR_PUBLIC_KEY',
      )
      .then(
        (result) => {
          alert('message sent successfully!');
          e.target.result();
        },
      );
    }
  }
  return (
    <div className="contact-page">
      <div className="contact-container">
        
        <header className="contact-header">
          <h1 className="contact-main-title">GET IN TOUCH</h1>
          <p className="contact-subtitle">
            Have questions about your meal box delivery? Drop us a message or reach out directly.
          </p>
        </header>

        <div className="contact-layout">
          
          <div className="contact-form-wrapper">
            
            <h2 className="form-box-title">Send Us A Message</h2>
          
            <form className="main-contact-form" onSubmit={(e) => e.preventDefault()}>
              
              
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" placeholder="Your name" required />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" placeholder="Your email address" required />
              </div>

              <div className="form-group">
                <label htmlFor="message">How can we help you?</label>
                <textarea id="message" rows="5" placeholder="Tell us about your catering needs, meal choices or feedback..." required></textarea>
              </div>

              <button type="submit" className="contact-submit-btn">SEND MESSAGE</button>
            </form>
          </div>

          <div className="contact-info-wrapper">
            <h2 className="info-box-title">Our Kitchen Info</h2>
            
            <div className="info-card-grid">
              
              <div className="info-card">
                <span className="info-icon">📍</span>
                <div>
                  <h3>Kitchen Hub</h3>
                  <p>Brass Street, Off Owerri Road, Aba, Abia State</p>
                </div>
              </div>

              <div className="info-card">
                <span className="info-icon">📞</span>
                <div>
                  <h3>Call or WhatsApp</h3>
                  <p>
                    <a 
                      href="https://wa.me/2348038827546" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      style={{ color: '#ff6b00', textDecoration: 'none', fontWeight: '600' }}
                    >
                      08038827546
                    </a>
                  </p>
                </div>
              </div>

              <div className="info-card">
                <span className="info-icon">🕒</span>
                <div>
                  <h3>Kitchen Hours</h3>
                  <p>Monday - Saturday: 8:00 AM - 7:00 PM</p>
                  <p className="info-note">*Orders must be placed 24h in advance.</p>
                </div>
              </div>

              <div className="info-card">
                <span className="info-icon">🏍️</span>
                <div>
                  <h3>Delivery Areas</h3>
                  <p>Brass Street, Owerri Road axis, GRA, Ogbor Hill, and central Aba</p>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
