// import React, { useEffect, useState, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Home.css";
// // Hero Images
// import hero1 from "./1.png";
// import hero2 from "./2.png";
// import hero3 from "./3.png";
// import hero4 from "./4.png";
// import hero5 from "./5.png";
// // World map
// import wmap from "./worldmap.jpg";
// // Cup images for clock
// import cup1 from "./35_40ml.jpg";
// import cup2 from "./50ml.jpg";
// import cup3 from "./50ml ic wati.jpg";
// import cup4 from "./75ml.jpg";
// import cup5 from "./100ml.jpg";
// import cup6 from "./100sp.jpg";
// import cup7 from "./150sp.jpg";
// import cup8 from "./180ml.jpg";
// import cup9 from "./200ml.jpg";
// import cup10 from "./100_ic_wati.jpg";
// // Category Images
// import catAll from "./all_categories.jpg";
// import cat35_40 from "./35_40ml.jpg";
// import cat50_ic_wati from "./50_ic_wati.jpg";
// import cat50 from "./50ml.jpg";
// import cat65 from "./65ml.jpg";
// import cat65sp from "./65sp.jpg";
// import cat75 from "./75ml.jpg";
// import cat75sp from "./75sp.jpg";
// import cat100 from "./100ml.jpg";
// import cat100sp from "./100sp.jpg";
// import cat100_ic_wati from "./100_ic_wati.jpg";
// import cat180 from "./180ml.jpg";
// import cat180sp from "./150sp.jpg";
// import cat200 from "./200ml.jpg";
// import cat200sp from "./200sp.jpg";
// import cat200long from "./200long.jpg";
// import cat200longsp from "./200longsp.jpg";
// import cat250spcut from "./250sp_cut.jpg";
// import cat300sp from "./300sp.jpg";
// import catMachines from "./machines.jpg";

// /* ---------------- CLOCK COMPONENT ---------------- */
// const CupClock = () => {
//   const [seconds, setSeconds] = React.useState(new Date().getSeconds());
//   const [isTransitionActive, setIsTransitionActive] = React.useState(true);
//   const navigate = useNavigate();
//   const clockRef = useRef(null);

//   React.useEffect(() => {
//     const timer = setInterval(() => {
//       const currentSeconds = new Date().getSeconds();
//       if (currentSeconds === 0) {
//         setIsTransitionActive(false); // Disable transition at rollover second
//       } else {
//         setIsTransitionActive(true);  // Enable transition other times
//       }
//       setSeconds(currentSeconds);
//     }, 1000);
//     return () => clearInterval(timer);
//   }, []);

//   // Calculate angle with rollover fix:
//   const secondAngle = seconds === 0 ? 360 : seconds * 6;

//   // Cup images
//   const cups = [
//     { id: 1, img: cup1 },
//     { id: 2, img: cup2 },
//     { id: 3, img: cup3 },
//     { id: 4, img: cup4 },
//     { id: 5, img: cup5 },
//     { id: 6, img: cup6 },
//     { id: 7, img: cup7 },
//     { id: 8, img: cup8 },
//     { id: 9, img: cup9 },
//     { id: 10, img: cup10 },
//   ];

//   const handleCupClick = (id) => {
//     navigate(`/product/${id}`);
//   };

//   const handleProductButtonClick = () => {
//     navigate("/products");
//   };

//   return (
//     <div className="clock-container" ref={clockRef}>
//       {cups.map((cup, index) => {
//         const angle = (index / cups.length) * 360;
//         const radius = 120; // radius from center
//         const x = radius * Math.cos((angle * Math.PI) / 180);
//         const y = radius * Math.sin((angle * Math.PI) / 180);
//         return (
//           <img
//             key={cup.id}
//             src={cup.img}
//             alt={`cup-${cup.id}`}
//             className="cup-image"
//             style={{
//               transform: `translate(${x}px, ${y}px) rotate(${angle}deg)`,
//             }}
//             onClick={() => handleCupClick(cup.id)}
//           />
//         );
//       })}

//       {/* Center dot */}
//       <div className="center-dot"></div>

//       {/* Second hand removed as requested */}
//     </div>
//   );
// };
// /* ---------------- END CLOCK COMPONENT ---------------- */

// const Home = () => {
//   const heroImages = [hero1, hero2, hero3, hero4, hero5];
//   const [currentHeroIndex, setCurrentHeroIndex] = useState(0);
//   const [listening, setListening] = useState(false);
//   const [voiceOutput, setVoiceOutput] = useState("");
//   const clockSectionRef = useRef(null);
//   const [clockScrollY, setClockScrollY] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentHeroIndex((prev) => (prev + 1) % heroImages.length);
//     }, 5000);
    
//     // Handle scroll effect for clock section
//     const handleScroll = () => {
//       if (clockSectionRef.current) {
//         const rect = clockSectionRef.current.getBoundingClientRect();
//         const scrollY = window.scrollY;
//         setClockScrollY(scrollY);
//       }
//     };
    
//     window.addEventListener('scroll', handleScroll);
    
//     return () => {
//       clearInterval(interval);
//       window.removeEventListener('scroll', handleScroll);
//     };
//   }, [heroImages.length]);

//   const startListening = async () => {
//     if (!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
//       setVoiceOutput("❌ Speech Recognition not supported on this browser/device.");
//       return;
//     }
//     if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
//       setVoiceOutput("⚠️ Microphone access is not available in this browser/device.");
//       return;
//     }
//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
//       stream.getTracks().forEach((track) => track.stop());
//       const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
//       const recognition = new SpeechRecognition();
//       recognition.continuous = false;
//       recognition.lang = "en-US";
//       recognition.interimResults = false;
//       recognition.maxAlternatives = 1;
//       recognition.onstart = () => {
//         setListening(true);
//         setVoiceOutput("🎙️ Listening... Say a command like 'open product page'");
//       };
//       recognition.onresult = (event) => {
//         const transcript = event.results[0][0].transcript.toLowerCase().trim();
//         setVoiceOutput(`You said: "${transcript}"`);
//         if (transcript.includes("product")) window.location.href = "/products";
//         else if (transcript.includes("about")) window.location.href = "/about";
//         else if (transcript.includes("contact")) window.location.href = "/contact";
//         else if (transcript.includes("gallery")) window.location.href = "/gallery";
//         else if (transcript.includes("home")) window.location.href = "/";
//         else setVoiceOutput("❓ Didn't understand. Try again.");
//         setListening(false);
//       };
//       recognition.onerror = (e) => {
//         setVoiceOutput("⚠️ Error: " + e.error);
//         setListening(false);
//       };
//       recognition.onend = () => setListening(false);
//       recognition.start();
//     } catch (err) {
//       if (err.name === "NotAllowedError") {
//         setVoiceOutput("⚠️ Please allow microphone access in your browser settings.");
//       } else {
//         setVoiceOutput("⚠️ Mic error: " + err.message);
//       }
//     }
//   };

//   // Categories
//   const categories = [
//     { name: "All Categories", img: catAll },
//     { name: "35/40 ML", img: cat35_40 },
//     { name: "50 IC WATI", img: cat50_ic_wati },
//     { name: "50 ML", img: cat50 },
//     { name: "65 ML", img: cat65 },
//     { name: "65 SP", img: cat65sp },
//     { name: "75 ML", img: cat75 },
//     { name: "75 SP", img: cat75sp },
//     { name: "100 ML", img: cat100 },
//     { name: "100 SP", img: cat100sp },
//     { name: "100 IC WATI", img: cat100_ic_wati },
//     { name: "180 ML", img: cat180 },
//     { name: "180 SP", img: cat180sp },
//     { name: "200 ML", img: cat200 },
//     { name: "200 SP", img: cat200sp },
//     { name: "200 LONG", img: cat200long },
//     { name: "200 LONG SP", img: cat200longsp },
//     { name: "250 SP CUT", img: cat250spcut },
//     { name: "300 SP", img: cat300sp },
//     { name: "Machines", img: catMachines },
//   ];

//   return (
//     <div className="home-container">
//       {/* Hero Section */}
//       <section className="hero-section">
//         <div
//           className="hero-background"
//           style={{ backgroundImage: `url(${heroImages[currentHeroIndex]})` }}
//         ></div>
//         <div className="hero-overlay"></div>
//         <div className="hero-content">
//           <h2>Best From Day One</h2>
//           <h1>Packaging with Purpose</h1>
//           <p>Premium eco-friendly paper cups for a sustainable tomorrow.</p>
//           <button
//             className="cta-button"
//             onClick={() => (window.location.href = "/products")}
//           >
//             Explore Our Products
//           </button>
//         </div>
//       </section>

//       {/* Voice Assistant */}
//       <button
//         className={`voice-button ${listening ? "listening" : ""}`}
//         onClick={startListening}
//         title="Click and speak"
//       >
//         🎤
//       </button>
//       <div className="voice-output">
//         {voiceOutput || "Click 🎤 and say 'open product page'"}
//       </div>

//       {/* Categories */}
//       <section className="categories-section">
//         <div className="categories-container">
//           <div className="categories-scroll">
//             {categories.concat(categories).map((cat, idx) => (
//               <a key={idx} href="/products" className="category-item">
//                 <img
//                   src={cat.img}
//                   alt={cat.name}
//                   className="category-image"
//                   onError={(e) => {
//                     e.currentTarget.onerror = null;
//                     e.currentTarget.src = hero1;
//                   }}
//                 />
//                 <span className="category-name">{cat.name}</span>
//               </a>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CLOCK SECTION */}
//       <section 
//         className="clock-section" 
//         ref={clockSectionRef}
//         style={{ 
//           backgroundPositionY: `${clockScrollY * 0.2}px`,
//           backgroundSize: 'cover'
//         }}
//       >
//         <br />
//         <h2 className="section-title">Our Unique Cup Clock</h2>
//         <br />
//         <br />
//         <CupClock />
//       </section>

//       {/* Brand Section */}
//       <section
//         className="brand-section"
//         style={{ backgroundImage: `url(${heroImages[1]})` }}
//       >
//         <div className="overlay"></div>
//         <div className="container content">
//           <h1 className="section-title">Make Your Brand Stand Out</h1>
//           <p className="section-description">
//             At RadheDispoWorld Paper Cup, we offer full customizable options to
//             help you showcase your logo, colors, and messaging directly on your
//             packaging. Whether you're running a café, food trucks, or global
//             chain, our custom prints turn every product into a brand experience.
//             We also cater to low MOQ orders, making custom design accessible for
//             all business sizes. With high-quality printing and vibrant designs,
//             we ensure your packaging fosters a lasting impression on every
//             customer.
//           </p>
//           <div className="divider"></div>
//           <div className="contact-info">
//             <p className="contact-text">
//               <a
//                 href="/contact"
//                 style={{ color: "inherit", textDecoration: "underline" }}
//               >
//                 Contact Us
//               </a>{" "}
//               |{" "}
//               <a
//                 href="https://www.google.com/maps/place/RADHE+PEPAR+CUP+(RADHE+DISPOWORLD)/@22.990161,72.745078,15z/data=!4m6!3m5!1s0x395e877fb7a04361:0x4e2376226ab352dd!8m2!3d22.9901605!4d72.7450784!16s%2Fg%2F11kg2w5ksn?hl=en&entry=ttu&g_ep=EgoyMDI1MDkxMC4wIKXMDSoASAFQAw%3D%3D"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 style={{ color: "inherit", textDecoration: "underline" }}
//               >
//                 Location
//               </a>
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Global Section */}
//       <section className="global-section">
//         <div className="container">
//           <h1 className="section-title">Trusted Across Borders</h1>
//           <p className="section-subtitle">
//             Delivering sustainable packaging to the world.
//           </p>
//           <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
//             <img src={wmap} alt="World Map" className="world-map-image" />
//             <p className="section-description" style={{ maxWidth: 700 }}>
//               RadheDispoWorld Paper Cup proudly exports to UAE, USA, Canada, UK,
//               and Australia—serving businesses worldwide with consistent quality
//               and reliability. Our growing global footprint is a testament to
//               our commitment to excellence and eco-conscious solutions.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Stats Section */}
//       <section className="stats-section">
//         <div className="container">
//           <h1 className="section-title">Built on Purpose</h1>
//           <p className="section-subtitle">Driven by Values.</p>
//           <div className="stats-grid">
//             <div className="stat-item">
//               <h2 className="stat-number">11+</h2>
//               <p className="stat-label">Countries</p>
//             </div>
//             <div className="stat-item">
//               <h2 className="stat-number">1B+</h2>
//               <p className="stat-label">Cups Production Annually</p>
//             </div>
//             <div className="stat-item">
//               <h2 className="stat-number">1,000+</h2>
//               <p className="stat-label">Clients</p>
//             </div>
//             <div className="stat-item">
//               <h2 className="stat-number">40+</h2>
//               <p className="stat-label">Employees</p>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Home;


import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";
// Hero Images
import hero1 from "./1.png";
import hero2 from "./2.png";
import hero3 from "./3.png";
import hero4 from "./4.png";
import hero5 from "./5.png";
// World map
import wmap from "./worldmap.jpg";
// Cup images for clock
import cup1 from "./35_40ml.jpg";
import cup2 from "./50ml.jpg";
import cup3 from "./50ml ic wati.jpg";
import cup4 from "./75ml.jpg";
import cup5 from "./100ml.jpg";
import cup6 from "./100sp.jpg";
import cup7 from "./150sp.jpg";
import cup8 from "./180ml.jpg";
import cup9 from "./200ml.jpg";
import cup10 from "./200sp.jpg";
// Category Images
import catAll from "./all_categories.jpg";
import cat35_40 from "./35_40ml.jpg";
import cat50_ic_wati from "./50_ic_wati.jpg";
import cat50 from "./50ml.jpg";
import cat65 from "./65ml.jpg";
import cat65sp from "./65sp.jpg";
import cat75 from "./75ml.jpg";
import cat75sp from "./75sp.jpg";
import cat100 from "./100ml.jpg";
import cat100sp from "./100sp.jpg";
import cat100_ic_wati from "./100_ic_wati.jpg";
import cat180 from "./180ml.jpg";
import cat180sp from "./150sp.jpg";
import cat200 from "./200ml.jpg";
import cat200sp from "./200sp.jpg";
import cat200long from "./200long.jpg";
import cat200longsp from "./200longsp.jpg";
import cat250spcut from "./250sp_cut.jpg";
import cat300sp from "./300sp.jpg";
import catMachines from "./machines.jpg";

/* ---------------- CLOCK COMPONENT ---------------- */
const CupClock = () => {
  const navigate = useNavigate();
  const [second, setSecond] = useState(new Date().getSeconds());
  const [activeCup, setActiveCup] = useState(0);
  const [dimensions, setDimensions] = useState({
    size: 370,
    face: 285,
    radius: 132,
    hand: 135,
    center: 28,
    cupActive: 76,
    cup: 60,
    handWidth: 7,
    buttonRadius: 120,
  });

  // Responsive adjustments
  useEffect(() => {
    function handleResize() {
      const w = window.innerWidth;
      if (w < 400) {
        setDimensions({
          size: 220,
          face: 150,
          radius: 70,
          hand: 70,
          center: 16,
          cupActive: 44,
          cup: 32,
          handWidth: 4,
          buttonRadius: 62,
        });
      } else if (w < 600) {
        setDimensions({
          size: 270,
          face: 200,
          radius: 95,
          hand: 90,
          center: 20,
          cupActive: 54,
          cup: 40,
          handWidth: 5,
          buttonRadius: 80,
        });
      } else if (w < 900) {
        setDimensions({
          size: 320,
          face: 240,
          radius: 115,
          hand: 110,
          center: 24,
          cupActive: 62,
          cup: 50,
          handWidth: 6,
          buttonRadius: 100,
        });
      } else {
        setDimensions({
          size: 370,
          face: 285,
          radius: 132,
          hand: 135,
          center: 28,
          cupActive: 76,
          cup: 60,
          handWidth: 7,
          buttonRadius: 120,
        });
      }
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Cup images and names
  const cups = [
    { id: 1, img: cup1, name: "35/40ml" },
    { id: 2, img: cup2, name: "50ml" },
    { id: 3, img: cup3, name: "50ml IC Wati" },
    { id: 4, img: cup4, name: "75ml" },
    { id: 5, img: cup5, name: "100ml" },
    { id: 6, img: cup6, name: "100 SP" },
    { id: 7, img: cup7, name: "150 SP" },
    { id: 8, img: cup8, name: "180ml" },
    { id: 9, img: cup9, name: "200ml" },
    { id: 10, img: cup10, name: "200 SP" },
  ];

  // Update second hand every second
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setSecond(now.getSeconds());
      setActiveCup(now.getSeconds() % cups.length);
    }, 1000);
    return () => clearInterval(interval);
  }, [cups.length]);

  // Second hand angle
  const secondHandAngle = (activeCup / cups.length) * 360;

  const handleProductButtonClick = () => {
    navigate("/products");
  };

  const handleCupClick = (id) => {
    navigate(`/products`);
  };

  // Professional UI + Responsive
  return (
    <div
      className="clock-container"
      style={{
        position: "relative",
        width: dimensions.size,
        height: dimensions.size,
        margin: "0 auto",
        background: "linear-gradient(135deg, #f8fafc 60%, #e0f7fa 100%)",
        borderRadius: "50%",
        boxShadow: "0 8px 32px 0 #2a9d8f22, 0 1.5px 8px #2a9d8f11",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "visible",
        border: "6px solid #2a9d8f22",
        maxWidth: "100vw",
        minWidth: 180,
        minHeight: 180,
        touchAction: "manipulation",
      }}
    >
      {/* Clock face */}
      <div
        style={{
          position: "absolute",
          width: dimensions.face,
          height: dimensions.face,
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.96)",
          boxShadow: "0 2px 18px #2a9d8f22, 0 1.5px 8px #2a9d8f11",
          zIndex: 0,
          border: "2.5px solid #b2f2e5",
        }}
      />
      {/* Cups around the clock */}
      {cups.map((cup, index) => {
        const angle = (index / cups.length) * 360;
        const radius = dimensions.radius;
        const x = radius * Math.cos((angle - 90) * Math.PI / 180);
        const y = radius * Math.sin((angle - 90) * Math.PI / 180);
        const isActive = activeCup === index;
        return (
          <div
            key={cup.id}
            style={{
              position: "absolute",
              left: `calc(50% + ${x}px)`,
              top: `calc(50% + ${y}px)`,
              transform: "translate(-50%, -50%)",
              zIndex: isActive ? 3 : 2,
              cursor: "pointer",
              transition: "z-index 0.2s",
              textAlign: "center",
              filter: isActive ? "none" : "grayscale(0.15) brightness(0.97)",
              width: isActive ? dimensions.cupActive + 16 : dimensions.cup + 8,
              maxWidth: "22vw",
              minWidth: 32,
            }}
            onClick={() => handleCupClick(cup.id)}
            tabIndex={0}
            aria-label={`See products for ${cup.name}`}
            onKeyPress={e => {
              if (e.key === "Enter" || e.key === " ") handleCupClick(cup.id);
            }}
          >
            <img
              src={cup.img}
              alt={`cup-${cup.id}`}
              className="cup-image"
              style={{
                width: isActive ? dimensions.cupActive : dimensions.cup,
                height: isActive ? dimensions.cupActive : dimensions.cup,
                borderRadius: "50%",
                border: isActive ? "3.5px solid #2a9d8f" : "2.5px solid #e0e0e0",
                boxShadow: isActive
                  ? "0 0 32px #2a9d8f66, 0 2px 12px #2a9d8f22"
                  : "0 1px 6px #bdbdbd22",
                background: "#fff",
                transition:
                  "width 0.22s, height 0.22s, box-shadow 0.22s, border 0.22s",
                objectFit: "cover",
                filter: isActive ? "none" : "grayscale(0.18) brightness(0.97)",
                maxWidth: "100%",
                minWidth: 24,
                minHeight: 24,
                userSelect: "none",
                pointerEvents: "auto",
              }}
              draggable={false}
            />
            <div
              style={{
                marginTop: 4,
                fontSize: isActive
                  ? dimensions.size < 250
                    ? "0.85em"
                    : "1.01em"
                  : dimensions.size < 250
                  ? "0.75em"
                  : "0.89em",
                color: isActive ? "#2a9d8f" : "#555",
                fontWeight: isActive ? 700 : 500,
                textShadow: isActive
                  ? "0 2px 8px #2a9d8f22"
                  : "0 1px 2px #fff",
                letterSpacing: "0.01em",
                background: isActive
                  ? "linear-gradient(90deg, #e0f7fa 60%, #b2f2e5 100%)"
                  : "none",
                borderRadius: isActive ? "8px" : "0",
                padding: isActive ? "2px 8px" : "0",
                transition: "color 0.2s, background 0.2s, font-size 0.2s",
                boxShadow: isActive ? "0 1px 4px #2a9d8f22" : "none",
                minWidth: 32,
                userSelect: "none",
                maxWidth: 80,
                overflow: "hidden",
                whiteSpace: "nowrap",
                textOverflow: "ellipsis",
              }}
            >
              {cup.name}
            </div>
          </div>
        );
      })}
      {/* Center dot */}
      <div
        className="center-dot"
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: dimensions.center,
          height: dimensions.center,
          background:
            "radial-gradient(circle, #2a9d8f 70%, #fff 100%)",
          border: "4px solid #fff",
          boxShadow: "0 2px 12px #2a9d8f33",
          borderRadius: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 5,
        }}
      ></div>
      {/* Second hand */}
      <div
        className="second-hand"
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: `${dimensions.handWidth}px`,
          height: `${dimensions.hand}px`,
          background: "linear-gradient(180deg, #e63946 60%, #ffb4a2 100%)",
          boxShadow: "0 2px 12px #e6394633",
          transform: `translate(-50%, -100%) rotate(${secondHandAngle}deg)`,
          transformOrigin: "bottom center",
          borderRadius: `${dimensions.handWidth / 2}px`,
          zIndex: 4,
          transition: "transform 0.22s cubic-bezier(.4,2,.6,1)",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
        }}
      >
        {/* Small text at the tip of the second hand */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "-18px",
            transform: "translate(-50%, -100%)",
            fontSize: dimensions.size < 250 ? "0.68em" : "0.78em",
            color: "#e63946",
            fontWeight: 600,
            background: "rgba(255,255,255,0.92)",
            borderRadius: "6px",
            padding: "1.5px 7px",
            boxShadow: "0 1px 4px #e6394633",
            letterSpacing: "0.01em",
            pointerEvents: "none",
            userSelect: "none",
            zIndex: 20,
            minWidth: 32,
            textAlign: "center",
            maxWidth: 80,
            overflow: "hidden",
            whiteSpace: "nowrap",
            textOverflow: "ellipsis",
          }}
        >
          {cups[activeCup].name}
        </div>
      </div>
      {/* Product button at the tip of the second hand */}
      <div
        style={{
          position: "absolute",
          left: `calc(50% + ${dimensions.buttonRadius * Math.cos(
            (secondHandAngle - 90) * Math.PI / 180
          )}px)`,
          top: `calc(50% + ${dimensions.buttonRadius * Math.sin(
            (secondHandAngle - 90) * Math.PI / 180
          )}px)`,
          transform: "translate(-50%, -50%)",
          zIndex: 10,
          pointerEvents: activeCup >= 0 ? "auto" : "none",
        }}
      >
        <button
          className="center-product-button"
          onClick={handleProductButtonClick}
          aria-label={`Go to Products page for ${cups[activeCup].name}`}
          title={`Go to Products: ${cups[activeCup].name}`}
          style={{
            display: "block",
            background:
              "linear-gradient(90deg, #2a9d8f 60%, #38b6ff 100%)",
            color: "#fff",
            border: "none",
            borderRadius: "22px",
            padding: dimensions.size < 250 ? "0.35em 0.8em" : "0.5em 1.6em",
            fontWeight: "bold",
            fontSize: dimensions.size < 250 ? "0.92em" : "1.08em",
            boxShadow: "0 4px 16px #2a9d8f33, 0 1.5px 8px #2a9d8f11",
            cursor: "pointer",
            letterSpacing: "0.01em",
            outline: "none",
            transition: "background 0.2s, box-shadow 0.2s",
            position: "relative",
            minWidth: 70,
            borderTop: "2px solid #fff",
            borderBottom: "2px solid #fff",
            whiteSpace: "nowrap",
            maxWidth: 120,
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          <span style={{ marginRight: 8, fontSize: "1.2em" }}>🛒</span>
          {cups[activeCup].name}
        </button>
      </div>
      {/* Responsive helper: hide on very small screens */}
      {dimensions.size < 200 && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 8,
            transform: "translateX(-50%)",
            fontSize: "0.82em",
            color: "#888",
            background: "rgba(255,255,255,0.85)",
            borderRadius: 8,
            padding: "2px 8px",
            zIndex: 20,
            boxShadow: "0 1px 4px #2a9d8f22",
            textAlign: "center",
            maxWidth: "90vw",
          }}
        >
          Swipe or tap cups to explore products
        </div>
      )}
    </div>
  );
};
/* ---------------- END CLOCK COMPONENT ---------------- */

const Home = () => {
  const heroImages = [hero1, hero2, hero3, hero4, hero5];
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);
  const [listening, setListening] = useState(false);
  const [voiceOutput, setVoiceOutput] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const startListening = async () => {
    if (!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      setVoiceOutput("❌ Speech Recognition not supported on this browser/device.");
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setVoiceOutput("⚠️ Microphone access is not available in this browser/device.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((track) => track.stop());
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.lang = "en-US";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.onstart = () => {
        setListening(true);
        setVoiceOutput("🎙️ Listening... Say a command like 'open product page'");
      };
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript.toLowerCase().trim();
        setVoiceOutput(`You said: "${transcript}"`);
        if (transcript.includes("product")) window.location.href = "/products";
        else if (transcript.includes("about")) window.location.href = "/about";
        else if (transcript.includes("contact")) window.location.href = "/contact";
        else if (transcript.includes("gallery")) window.location.href = "/gallery";
        else if (transcript.includes("home")) window.location.href = "/";
        else setVoiceOutput("❓ Didn't understand. Try again.");
        setListening(false);
      };
      recognition.onerror = (e) => {
        setVoiceOutput("⚠️ Error: " + e.error);
        setListening(false);
      };
      recognition.onend = () => setListening(false);
      recognition.start();
    } catch (err) {
      if (err.name === "NotAllowedError") {
        setVoiceOutput("⚠️ Please allow microphone access in your browser settings.");
      } else {
        setVoiceOutput("⚠️ Mic error: " + err.message);
      }
    }
  };

  // Categories
  const categories = [
    { name: "All Categories", img: catAll },
    { name: "35/40 ML", img: cat35_40 },
    { name: "50 IC WATI", img: cat50_ic_wati },
    { name: "50 ML", img: cat50 },
    { name: "65 ML", img: cat65 },
    { name: "65 SP", img: cat65sp },
    { name: "75 ML", img: cat75 },
    { name: "75 SP", img: cat75sp },
    { name: "100 ML", img: cat100 },
    { name: "100 SP", img: cat100sp },
    { name: "100 IC WATI", img: cat100_ic_wati },
    { name: "180 ML", img: cat180 },
    { name: "180 SP", img: cat180sp },
    { name: "200 ML", img: cat200 },
    { name: "200 SP", img: cat200sp },
    { name: "200 LONG", img: cat200long },
    { name: "200 LONG SP", img: cat200longsp },
    { name: "250 SP CUT", img: cat250spcut },
    { name: "300 SP", img: cat300sp },
    { name: "Machines", img: catMachines },
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div
          className="hero-background"
          style={{ backgroundImage: `url(${heroImages[currentHeroIndex]})` }}
        ></div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h2>Best From Day One</h2>
          <h1>Packaging with Purpose</h1>
          <p>Premium eco-friendly paper cups for a sustainable tomorrow.</p>
          <button
            className="cta-button"
            onClick={() => (window.location.href = "/products")}
          >
            Explore Our Products
          </button>
        </div>
      </section>

      {/* Voice Assistant */}
      <button
        className={`voice-button ${listening ? "listening" : ""}`}
        onClick={startListening}
        title="Click and speak"
      >
        🎤
      </button>
      <div className="voice-output">
        {voiceOutput || "Click 🎤 and say 'open product page'"}
      </div>

      {/* Categories */}
      <section className="categories-section">
        <div className="categories-container">
          <div className="categories-marquee">
            <div className="categories-marquee-inner">
              {categories.concat(categories).map((cat, idx) => (
                <a key={idx} href="/products" className="category-item">
                  <img
                    src={cat.img}
                    alt={cat.name}
                    className="category-image"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = hero1;
                    }}
                  />
                  <span className="category-name">{cat.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
        <style>
          {`
            .categories-marquee {
              overflow: hidden;
              width: 100%;
              position: relative;
              background: #fff;
              padding: 10px 0;
            }
            .categories-marquee-inner {
              display: flex;
              width: max-content;
              animation: marquee-scroll 25s linear infinite;
            }
            @keyframes marquee-scroll {
              0% {
                transform: translateX(0);
              }
              100% {
                transform: translateX(-50%);
              }
            }
            .category-item {
              display: flex;
              flex-direction: column;
              align-items: center;
              margin: 0 24px;
              text-decoration: none;
              color: inherit;
              min-width: 120px;
              transition: transform 0.2s;
            }
            .category-item:hover {
              transform: scale(1.08);
            }
            .category-image {
              width: 80px;
              height: 80px;
              object-fit: cover;
              border-radius: 50%;
              border: 2px solid #eee;
              margin-bottom: 8px;
              background: #fafafa;
            }
            .category-name {
              font-size: 1rem;
              font-weight: 500;
              text-align: center;
              white-space: nowrap;
            }
            @media (max-width: 600px) {
              .category-item {
                min-width: 80px;
                margin: 0 10px;
              }
              .category-image {
                width: 50px;
                height: 50px;
              }
              .category-name {
                font-size: 0.85rem;
              }
            }
          `}
        </style>
      </section>

      {/* CLOCK SECTION */}
      <section className="clock-section">
        <br />
        <h2 className="section-title">Our Unique Cup Clock</h2>
        <br />
        <br />
        <CupClock />
      </section>

      {/* Brand Section */}
      <section
        className="brand-section"
        style={{ backgroundImage: `url(${heroImages[1]})` }}
      >
        <div className="overlay"></div>
        <div className="container content" style={{ color: "#222" }}>
          <h1 className="section-title" style={{ color: "#222" }}>Make Your Brand Stand Out</h1>
          <p className="section-description" style={{ color: "#222" }}>
            At RadheDispoWorld Paper Cup, we offer full customizable options to
            help you showcase your logo, colors, and messaging directly on your
            packaging. Whether you're running a café, food trucks, or global
            chain, our custom prints turn every product into a brand experience.
          </p>
          <div className="divider"></div>
          <div className="contact-info">
            <p className="contact-text" style={{ color: "#222" }}>
              <a
                href="/contact"
                style={{ color: "#222", textDecoration: "underline" }}
              >
                Contact Us
              </a>{" "}
              |{" "}
              <a
                href="https://www.google.com/maps/place/RADHE+PEPAR+CUP+(RADHE+DISPOWORLD)/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#222", textDecoration: "underline" }}
              >
                Location
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Global Section */}
      <section className="global-section">
        <div className="container">
          <h1 className="section-title">Trusted Across Borders</h1>
          <p className="section-subtitle">
            Delivering sustainable packaging to the world.
          </p>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <img src={wmap} alt="World Map" className="world-map-image" />
            <p
              className="section-description"
              style={{
                maxWidth: 700,
                color: "var(--global-section-text, #222)",
                background: "var(--global-section-bg, transparent)",
                padding: "1em",
                borderRadius: "12px",
                transition: "background 0.3s, color 0.3s"
              }}
            >
              RadheDispoWorld Paper Cup proudly exports to UAE, USA, Canada, UK,
              Australia—serving businesses worldwide with consistent quality
              and eco-conscious solutions.
            </p>
            <style>
              {`
                @media (prefers-color-scheme: dark) {
                  .global-section .section-description {
                    --global-section-text: #e0e0e0;
                    --global-section-bg: #23272f;
                  }
                }
              `}
            </style>
          </div>
        </div>
      </section>
    </div>
  );
};
export default Home;
