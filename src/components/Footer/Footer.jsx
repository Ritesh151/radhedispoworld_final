// import React from "react";
// import "./Footer.css";

// function Footer() {
//   return (
//     <footer className="footer">
//       <div className="footer-container">
        
//         {/* Company Info */}
//         <div className="footer-section company-info">
//           <div
//             className="footer-logo"
//             style={{
//               cursor: "pointer",
//               display: "flex",
//               alignItems: "center",
//               gap: "0.6em",
//               padding: "0.5em 0",
//               userSelect: "none"
//             }}
//             onClick={() => {
//               window.location.href = "/";
//               window.location.reload();
//             }}
//           >
//             <img
//               src={require("./logo.png")}
//               alt="Radhe Cups Logo"
//               style={{
//                 height: "108px",
//                 width: "108px",
//                 borderRadius: "42px",
//                 boxShadow: "0 2px 8px #2a9d8f33",
//                 background: "#fff",
//                 objectFit: "",
//                 display: "block",
//                 margin: "0 auto"
//               }}
//             />
          
//           </div>
//           <p>
//             Leading manufacturer and supplier of eco-friendly and disposable paper cups.
//             <br />
//             Quality you can trust <span className="footer-emoji">☕</span>
//           </p>
//         </div>

//         {/* Pages */}
//         <div className="footer-section">
//           <h4>Pages</h4>
//           <ul>
//             <li><a href="/"><span className="footer-icon">🏠</span> Home</a></li>
//             <li><a href="/about"><span className="footer-icon">ℹ️</span> About</a></li>
//             <li><a href="/products"><span className="footer-icon">📦</span> Products</a></li>
//             <li><a href="/contact"><span className="footer-icon">📞</span> Contact</a></li>
//             <li><a href="/gallery"><span className="footer-icon">🖼️</span> Gallery</a></li>
//           </ul>
//         </div>

//         {/* Product Info */}
//         <div className="footer-section">
//           <h4>Product Categories</h4>
//           <ul>
//             <li><a href="/products/">Paper Cups</a></li>
//             <li><a href="/products/">Designed Printed Cups</a></li>
//             <li><a href="/products/">Paper Cups Machine Making</a></li>
//             <li><a href="/products/">Biodegradable Paper Cups</a></li>
//             <li><a href="/products/">Custom Logo Printing</a></li>
//           </ul>
//         </div>

//         {/* Connect with us */}
//         <div className="footer-section">
//           <h4>Connect With Us</h4>
//           <ul className="social-links">
//             <li>
//               <a href="mailto:info@radhedispoworld@gmail.com"><span className="footer-icon">✉️</span> Email</a>
//             </li>
//             <li>
//               <a href="https://www.facebook.com/p/Radhe-Dispoworld-Ahmedabad-100086548599466/" target="_blank" rel="noopener noreferrer">
//                 <span className="footer-icon">👍</span> Facebook
//               </a>
//             </li>
//             <li>
//               <a href="https://www.instagram.com/radhe_group_ahmedabad?igsh=M3hvcWYzbjNvamFy" target="_blank" rel="noopener noreferrer">
//                 <span className="footer-icon">📷</span> Instagram
//               </a>
//             </li>
//             <li>
//               <a
//                 href="https://wa.me/918980005230"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="whatsapp-link"
//               >
//                 <span className="footer-icon">💬</span> WhatsApp
//               </a>
//             </li>
//           </ul>
//         </div>

//         {/* Mini Google Map */}
//         <div className="footer-section map-section">
//           <h4>Find Us</h4>
//           <div className="map-container">
//             <iframe
//               title="RadheDispoWorld Location"
//               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.964073289074!2d72.8868933153347!3d21.19292798591559!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x4e2376226ab352dd!2sRADHE%20PEPAR%20CUP%20(RADHE%20DISPOWORLD)!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
//               width="100%"
//               height="100%"
//               style={{ border: 0 }}
//               allowFullScreen=""
//               loading="lazy"
//             ></iframe>
//           </div>
//         </div>
//       </div>

//       <div className="footer-bottom">
//         <p>© {new Date().getFullYear()} RadheDispoWorld | All Rights Reserved.</p>
//       </div>
//     </footer>
//   );
// }

// export default Footer;



import React from "react";
import "./Footer.css";
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Company Info */}
        <div className="footer-section company-info">
          <div
            className="footer-logo"
            style={{
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "0.6em",
              padding: "0.5em 0",
              userSelect: "none"
            }}
            onClick={() => {
              window.location.href = "/";
              window.location.reload();
            }}
          >
            <img
              src={require("./Logo.png")} 
              alt="Radhe Cups Logo"
              style={{
                height: "168px",
                width: "168px",
                borderRadius: "47px",
                boxShadow: "0 2px 8px #2a9d8f33",
                background: "#fff",
                display: "block",
                margin: "0 auto 1"
              }}
            />
          </div>
          <p>
            Leading manufacturer and supplier of eco-friendly and disposable paper cups.
            <br />
            Quality you can trust <span className="footer-emoji">☕</span>
          </p>
        </div>
        {/* Pages */}
        <div className="footer-section">
          <h4>Pages</h4>
          <ul>
            <li><a href="/"><span className="footer-icon">🏠</span> Home</a></li>
            <li><a href="/about"><span className="footer-icon">ℹ️</span> About</a></li>
            <li><a href="/products"><span className="footer-icon">📦</span> Products</a></li>
            <li><a href="/contact"><span className="footer-icon">📞</span> Contact</a></li>
            <li><a href="/gallery"><span className="footer-icon">🖼️</span> Gallery</a></li>
          </ul>
        </div>
        {/* Product Info */}
        <div className="footer-section">
          <h4>Product Categories</h4>
          <ul>
            <li><a href="/products/">Paper Cups</a></li>
            <li><a href="/products/">Designed Printed Cups</a></li>
            <li><a href="/products/">Paper Cups Making Machine</a></li>
            <li><a href="/products/">Biodegradable Paper Cups</a></li>
            <li><a href="/products/">Custom Logo Printing</a></li>
          </ul>
        </div>
        {/* Connect with us */}
        <div className="footer-section">
          <h4>Connect With Us</h4>
          <ul className="social-links">
            <li>
              <a href="mailto:radhedispoworld@gmail.com"><span className="footer-icon">✉️</span> Email</a>
            </li>
            <li>
              <a href="https://www.facebook.com/p/Radhe-Dispoworld-Ahmedabad-100086548599466/" target="_blank" rel="noopener noreferrer">
                <span className="footer-icon">👍</span> Facebook
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/radhe_group_ahmedabad?igsh=M3hvcWYzbjNvamFy" target="_blank" rel="noopener noreferrer">
                <span className="footer-icon">📷</span> Instagram
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/918980005230"
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-link"
              >
                <span className="footer-icon">💬</span> WhatsApp
              </a>
            </li>
          </ul>
        </div>
        {/* Mini Google Map */}
        <div className="footer-section map-section">
          <h4>Find Us</h4>
          <div className="map-container">
            <iframe
              title="RadheDispoWorld Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.964073289074!2d72.8868933153347!3d21.19292798591559!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x4e2376226ab352dd!2sRADHE%20PEPAR%20CUP%20(RADHE%20DISPOWORLD)!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} RadheDispoWorld | All Rights Reserved. <br />
          <span role="img" aria-label="sparkles">✨</span> Made By{" "}
          <a
            href="https://riteshgajjar.pages.dev/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#ffd700", textDecoration: "underline", fontWeight: 500 }}
          >
            Ritesh Gajjar
          </a>{" "}
          <span role="img" aria-label="rocket">🚀</span>
        </p>
      </div>
    </footer>
  );
}
export default Footer;
