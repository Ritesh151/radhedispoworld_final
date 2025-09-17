import React, { useState } from 'react';
import emailjs from 'emailjs-com';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);

    // Replace these with your actual EmailJS credentials
    const serviceID = 'service_k86cw4u';
    const templateID = 'template_b1j35tw';
    const userID = 'jFwzQEz3RRthFFs71';

    emailjs
      .send(
        serviceID,
        templateID,
        {
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          message: formData.message,
        },
        userID
      )
      .then(
        (result) => {
          console.log('Email sent:', result.text);
          alert('✅ Thank you! Your message has been sent.');
          setFormData({ name: '', email: '', phone: '', message: '' });
          setIsSending(false);
        },
        (error) => {
          console.error('Error:', error.text);
          alert('❌ Failed to send message. Please try again later.');
          setIsSending(false);
        }
      );
  };

  return (
    <div className="contact-container">
      <br />
      <br />
      <br />
      <div className="contact-content">
        <div className="contact-info">
          <h1 className="company-name">Radhe Dispoworld</h1>
          <p className="owner-name">Owner - Purv Patel</p>

          <div className="description">
            <p>Radhe Dispoworld is a since 2018 Ahmedabad (Gujarat) based manufacturing company.</p>
            <p>We are manufacturing paper cups in various sizes and dimensions.</p>
            <p>We also customize our products as per client's requirements.</p>
          </div>

          <div className="contact-details">
            <div className="contact-item">
              <span className="icon">📍</span>
              <span className="text">
                Plot No.46 Road No.1 Gopal Charan Industrial Hub,
                Bakrol Bujrang, Ahmedabad,
                Pin - 382430
              </span>
            </div>

            <div className="contact-item">
              <span className="icon">📧</span>
              <a href="mailto:radhedispoworld@gmail.com" className="text">radhedispoworld@gmail.com</a>
            </div>

            <div className="contact-item">
              <span className="icon">📞</span>
              <a href="tel:+918980005230" className="text">+91 8980005230</a>
            </div>

            <div className="contact-item">
              <span className="icon">📞</span>
              <a href="tel:+919904445230" className="text">Alternate: +91 9904445230</a>
            </div>

            <div className="contact-item">
              <span className="icon">📞</span>
              <a href="tel:+919924445230" className="text">Alternate: +91 99244 45230</a>
            </div>
          </div>
        </div>

        <div className="contact-form-container">
          <h2>Get In Touch</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-btn" disabled={isSending}>
              {isSending ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
