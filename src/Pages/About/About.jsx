import React, { useState, useEffect, useRef } from 'react';
import './About.css';
import './Timeline.css'; 

// Import all factory images
import F1 from "./F1.jpg";
import F3 from "./F3.jpg";
import F4 from "./F4.jpg";
import F5 from "./F5.jpg";
import F7 from "./F7.jpg";
import F8 from "./F8.jpg";
import F9 from "./F9.jpg";

import Bhai from "./Bhai.jpg"; 

const About = () => {
  const factoryImages = [F1, F3, F4, F5, F7, F8, F9];
  const [lightboxImage, setLightboxImage] = useState(null);

  const scrollRef = useRef(null);

  // Continuous scrolling effect
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    let scrollAmount = 0;

    const scroll = () => {
      if (scrollContainer) {
        scrollAmount += 0.5; // speed
        if (scrollAmount >= scrollContainer.scrollWidth / 2) {
          scrollAmount = 0; // reset loop
        }
        scrollContainer.scrollLeft = scrollAmount;
      }
      requestAnimationFrame(scroll);
    };
    scroll();
  }, []);

  return (
    <div className="about-container">
      <br/><br/><br/>

      <div className="about-content">
        {/* Image Section */}
        <div className="image-container">
          <img 
            src={Bhai}
            alt="Radhe Dispoworld"
            className="about-image"
          />
        </div>

        {/* Description Section */}
        <div className="description-container">
          <h1 className="company-name">Radhe Dispoworld</h1>
          <p className="owner-name">Owner - Purv Patel</p>
          
          <div className="description">
            <p>Radhe Dispoworld is a since 2018 Ahmedabad (Gujarat) based manufacturing company.</p>
            <p>We are manufacturing paper cups in various sizes and dimensions.</p>
            <p>We also customize our products as per client's requirements.</p>
          </div>

          {/* Contact Info */}
          <div className="contact-info">
            <div className="contact-item"><span className="icon">📍</span><span className="text">Plot No.46 Road No.1 Gopal Charan Industrial Hub, Bakrol Bujrang, Ahmedabad, Pin - 382430</span></div>
            <div className="contact-item"><span className="icon">📧</span><span className="text">radhedispoworld@gmail.com</span></div>
            <div className="contact-item"><span className="icon">📞</span><span className="text">+91 8980005230</span></div>
            <div className="contact-item"><span className="icon">📞</span><span className="text">Alternate: +91 9904445230</span></div>
            <div className="contact-item"><span className="icon">📞</span><span className="text">Alternate: +91 9924445230</span></div>
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="timeline-container">
        <div className="timeline-item"><h2 className="year">2018</h2><p>Established in 2018 in Ahmedabad, Gujarat, Radhe Dispoworld started as a premium manufacturer of disposable paper products.</p></div>
        <div className="timeline-item"><h2 className="year">2019</h2><p>First 100+ clients milestone achieved.</p></div>
        <div className="timeline-item"><h2 className="year">2020</h2><p>Expanded production with new technology to meet growing customer demand.</p></div>
        <div className="timeline-item"><h2 className="year">Present</h2><p>Delivering eco-friendly, sustainable paper solutions trusted by clients across India and worldwide.</p></div>
      </div>

      {/* Factory Gallery Continuous Scroll */}
      <div className="factory-section">
        <h2 className="factory-title">Our Factory Gallery</h2>
        <div className="factory-gallery-scroll" ref={scrollRef}>
          {[...factoryImages, ...factoryImages].map((src, idx) => (
            <div
              key={idx}
              className="factory-gallery-img-link"
              onClick={() => setLightboxImage(src)}
            >
              <img
                src={src}
                alt={`Factory ${idx + 1}`}
                className="factory-img"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Overlay */}
      {lightboxImage && (
        <div className="lightbox" onClick={() => setLightboxImage(null)}>
          <img src={lightboxImage} alt="Fullscreen" className="lightbox-img" />
        </div>
      )}
    </div>
  );
};

export default About;
