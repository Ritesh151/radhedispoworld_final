// Gallery.jsx
import React, { useState } from 'react';
import './Gallery.css';
import i1 from "./GLEIMG/F1.jpg";
import i2 from "./GLEIMG/F2.jpg";
import i3 from "./GLEIMG/F3.jpg";
import i4 from "./GLEIMG/F4.jpg";
import i5 from "./GLEIMG/F5.jpg";

import A1 from "./GLEIMG/1.jpg";
import A2 from "./GLEIMG/Box.jpg";
import A3 from "./GLEIMG/Box_2.jpg";
import A4 from "./GLEIMG/M1.jpg";
import A5 from "./GLEIMG/M2.jpg";

import P1 from "./GLEIMG/Product_1.jpg";
import P2 from "./GLEIMG/Product_2.jpg";
import P3 from "./GLEIMG/Product_3.jpg";
import P4 from "./GLEIMG/Product_4.jpg";
import P5 from "./GLEIMG/Product_5.jpg";
import P6 from "./GLEIMG/Product_6.jpg";
import P7 from "./GLEIMG/Product_7.jpg";
import P8 from "./GLEIMG/Product_8.jpg";
import P9 from "./GLEIMG/Product_9.jpg";
import P10 from "./GLEIMG/Product_10.jpg";
import P11 from "./GLEIMG/Product_11.jpg";
import P12 from "./GLEIMG/Outside.png" ;

const Gallery = () => {
  const [staff] = useState([
    { id: 1, name: 'Purv Patel', role: 'CEO & Owner', image: i3 },
    { id: 2, name: 'Family With Staff Members', role: 'Quality Control', image: i2 },
    { id: 4, name: 'Staff Members', role: 'Staff Members', image: i4 },
    { id: 5, name: 'Family', role: 'Family', image: i5 },
  ]);

  const [galleryImages] = useState([
    { id: 1, src: A1, caption: 'Quality Area' },
    { id: 2, src: A2, caption: 'Paper Cups Box' },
    { id: 3, src: A3, caption: 'Paper Cups Box' },
    { id: 4, src: A4, caption: 'Paper Cups Machine' },
    { id: 5, src: A5, caption: 'Paper Cups Machine' },
    { id: 6, src: P12, caption: "Factory Outside View"}
  ]);

  const [products] = useState([
    { id: 1, name: 'I Love Chai Cups', image: P1, category: 'Designed Cups' },
    { id: 2, name: 'Nescafe cups', image: P2, category: 'Designed Cups' },
    { id: 3, name: 'Plain Cups', image: P3, category: 'Plain Cups' },
    { id: 4, name: 'Plain Cups', image: P4, category: 'Plain Cups' },
    { id: 5, name: 'Custom FxiedDesign', image: P5, category: 'Fixed Designed Cups' },
    { id: 6, name: 'E-co Frendly Paper Cups', image: P6, category: 'EcoFreindly cups' },
    { id: 7, name: 'Custom Fixed Designed Cups', image: P7, category: 'Fixed Designed Cups' },
    { id: 8, name: 'Unique Paper Cups', image: P8, category: 'Designed Cups' },
    { id: 9, name: 'Paper Cups Packets', image: P9, category: 'Designed Cups' },
    { id: 10, name: 'Paper Cups Packets', image: P10, category: 'Designed Cups' },
    { id: 11, name: 'Unique Designed Cups', image: P11, category: 'Fixed Designed Cups' },
  ]);

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightbox, setLightbox] = useState({ open: false, src: '', caption: '' });

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(product => product.category === selectedCategory);

  const categories = ['All', ...new Set(products.map(product => product.category))];

  return (
    <div className="gallery-container">
      {/* Staff Section */}
      <section className="staff-section">
        <h2 className="section-title">Our Team of Experts</h2>
        <p className="section-description">Meet the passionate and dedicated professionals behind our success.</p>
        <div className="staff-grid">
          {staff.map(person => (
            <div key={person.id} className="staff-card">
              <div className="staff-image-container">
                <img
                  src={person.image}
                  alt={person.name}
                  className="staff-image"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/300x300?text=Staff+Photo'; }}
                  onClick={() => setLightbox({ open: true, src: person.image, caption: `${person.name} - ${person.role}` })}
                />
              </div>
              <div className="staff-info">
                <h3 className="staff-name">{person.name}</h3>
                <p className="staff-role">{person.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery-section">
        <h2 className="section-title">A Look Inside Our World</h2>
        <p className="section-description">Explore our modern facilities, cutting-edge technology, and collaborative environment.</p>
        <div className="gallery-grid">
          {galleryImages.map(image => (
            <div key={image.id} className="gallery-item">
              <img
                src={image.src}
                alt={image.caption}
                className="gallery-image"
                onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=Factory+Image'; }}
                onClick={() => setLightbox({ open: true, src: image.src, caption: image.caption })}
              />
              <div className="gallery-caption">
                <p>{image.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section">
        <h2 className="section-title">Showcasing Our Innovations</h2>
        <p className="section-description">Discover our high-quality products, engineered for performance and reliability.</p>

        <div className="product-filters">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image-container">
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/300x300?text=Product+Image'; }}
                  onClick={() => setLightbox({ open: true, src: product.image, caption: product.name })}
                />
              </div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <span className="product-category">{product.category}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightbox.open && (
        <div className="lightbox" onClick={() => setLightbox({ open: false, src: '', caption: '' })}>
          <div className="lightbox-content">
            <img src={lightbox.src} alt={lightbox.caption} className="lightbox-image" />
            <p className="lightbox-caption">{lightbox.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
