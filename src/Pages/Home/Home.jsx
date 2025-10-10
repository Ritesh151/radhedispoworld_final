import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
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
import View from "../View";

/* ---------------- CLOCK COMPONENT ---------------- */
// Redesigned CupClock UI: Modern Card Carousel with Animated Highlight

const CupClock = () => {
  const navigate = useNavigate();

  // The correct order for the cups, starting from 180ml (top, 12 o'clock)
  const cups = [
    { id: 1, img: cup8, name: "180ml" },
    { id: 2, img: cup7, name: "150 SP" },
    { id: 3, img: cup10, name: "200 SP" },
    { id: 4, img: cup9, name: "200ml" },
    { id: 5, img: cup5, name: "100ml" },
    { id: 6, img: cup6, name: "100 SP" },
    { id: 7, img: cup4, name: "75ml" },
    { id: 8, img: cup3, name: "50ml IC Wati" },
    { id: 9, img: cup2, name: "50ml" },
    { id: 10, img: cup1, name: "35/40ml" },
  ];

  // State for the active cup index (0-9)
  const [activeCup, setActiveCup] = useState(() => {
    const now = new Date();
    return Math.floor(now.getSeconds() / 6) % cups.length;
  });

  // Animation: update active cup every 6 seconds
  useEffect(() => {
    let animationFrame;
    const tick = () => {
      const now = new Date();
      const seconds = now.getSeconds() + now.getMilliseconds() / 500;
      const cupIndex = Math.floor(seconds / 6) % cups.length;
      setActiveCup(cupIndex);
      animationFrame = requestAnimationFrame(tick);
    };
    animationFrame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrame);
    // eslint-disable-next-line
  }, [cups.length]);

  // Carousel logic: show 5 cards, center is active
  const getVisibleCups = () => {
    const total = cups.length;
    const visible = 5;
    const half = Math.floor(visible / 2);
    let indices = [];
    for (let i = -half; i <= half; i++) {
      let idx = (activeCup + i + total) % total;
      indices.push(idx);
    }
    return indices;
  };

  const visibleIndices = getVisibleCups();

  return (
    <div className="cup-carousel-container" style={{
      width: "100%",
      maxWidth: "700px",
      margin: "0 auto",
      padding: "2em 0 1.5em 0",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      position: "relative",
    }}>
      <div
        className="cup-carousel"
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-end",
          justifyContent: "center",
          gap: "1.2em",
          width: "100%",
          minHeight: "13em",
          position: "relative",
        }}
      >
        {visibleIndices.map((idx, i) => {
          const cup = cups[idx];
          const isActive = idx === activeCup;
          // For animation: scale and elevation
          const scale = isActive ? 1.18 : i === 1 || i === 3 ? 1.05 : 0.92;
          const opacity = isActive ? 1 : 0.7;
          const zIndex = isActive ? 10 : 5 - Math.abs(i - 2);
          const boxShadow = isActive
            ? "0 12px 40px rgba(212, 175, 55, 0.4), 0 4px 12px rgba(30, 41, 59, 0.2)"
            : "0 4px 12px rgba(0, 0, 0, 0.08)";
          const border = isActive
            ? "3px solid #d4af37"
            : "2px solid #e2e8f0";
          const bg = isActive
            ? "linear-gradient(135deg, #1e293b 0%, #334155 100%)"
            : "linear-gradient(135deg, #fff 80%, #f8fafc 100%)";
          return (
            <div
              key={cup.id}
              className={`cup-card${isActive ? " active" : ""}`}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "flex-end",
                padding: isActive ? "1.1em 1.2em 1.3em 1.2em" : "0.7em 0.8em 1em 0.8em",
                minWidth: "6em",
                maxWidth: "8em",
                borderRadius: "1.2em",
                background: bg,
                boxShadow,
                border,
                cursor: "pointer",
                transform: `scale(${scale})`,
                opacity,
                zIndex,
                transition: "all 0.35s cubic-bezier(.4,2,.3,1)",
                position: "relative",
                marginTop: isActive ? "-1.2em" : i === 2 ? "-0.5em" : "0",
              }}
              onClick={() => navigate("/products")}
              tabIndex={0}
            >
              <img
                src={cup.img}
                alt={cup.name + " paper cup"}
                loading="eager"
                  style={{
                    width: isActive ? "4.5em" : "3.2em",
                    height: isActive ? "4.5em" : "3.2em",
                    objectFit: "contain",
                    borderRadius: "1em",
                    background: "#fff",
                    boxShadow: isActive
                      ? "0 8px 24px rgba(212, 175, 55, 0.3)"
                      : "0 4px 8px rgba(0, 0, 0, 0.08)",
                    marginBottom: "0.6em",
                    transition: "all 0.3s cubic-bezier(.4,2,.3,1)",
                  }}
              />
              <span
                style={{
                  fontWeight: isActive ? 800 : 600,
                  color: isActive ? "#d4af37" : "#1e293b",
                  fontSize: isActive ? "1.2em" : "1em",
                  letterSpacing: "0.02em",
                  textAlign: "center",
                  textShadow: isActive ? "0 2px 8px rgba(212, 175, 55, 0.3)" : "none",
                  marginBottom: isActive ? "0.1em" : "0",
                  transition: "all 0.3s cubic-bezier(.4,2,.3,1)",
                  wordBreak: "break-word",
                }}
              >
                {cup.name}
              </span>
              {isActive && (
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    bottom: "-1.3em",
                    transform: "translateX(-50%)",
                    background: "linear-gradient(135deg, #d4af37 0%, #b8941e 100%)",
                    color: "#1a202c",
                    borderRadius: "1.2em",
                    padding: "0.3em 1.3em",
                    fontWeight: 700,
                    fontSize: "0.95em",
                    boxShadow: "0 4px 16px rgba(212, 175, 55, 0.4)",
                    border: "2px solid #fff",
                    letterSpacing: "0.05em",
                    pointerEvents: "none",
                    textTransform: "uppercase",
                  }}
                >
                  Featured
                </div>
              )}
            </div>
          );
        })}
      </div>

      <br/>
      
      <button
        className="carousel-product-button"
        style={{
          marginTop: "2.5em",
          background: "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
          color: "#d4af37",
          border: "2px solid #d4af37",
          borderRadius: "50px",
          padding: "1em 3em",
          fontWeight: "bold",
          fontSize: "1.2em",
          boxShadow: "0 8px 24px rgba(30, 41, 59, 0.3)",
          cursor: "pointer",
          transition: "all 0.3s ease",
          outline: "none",
          display: "flex",
          alignItems: "center",
          gap: "0.8em",
          minWidth: "10em",
          justifyContent: "center",
          textTransform: "uppercase",
          letterSpacing: "1px",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-3px)";
          e.currentTarget.style.boxShadow = "0 12px 32px rgba(212, 175, 55, 0.5)";
          e.currentTarget.style.background = "linear-gradient(135deg, #d4af37 0%, #b8941e 100%)";
          e.currentTarget.style.color = "#1a202c";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 8px 24px rgba(30, 41, 59, 0.3)";
          e.currentTarget.style.background = "linear-gradient(135deg, #1e293b 0%, #334155 100%)";
          e.currentTarget.style.color = "#d4af37";
        }}
        onClick={() => navigate("/products")}
      >
        <span role="img" aria-label="cart">🛒</span>
        <span
          onClick={e => {
            e.stopPropagation();
            navigate("/products");
            setTimeout(() => {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }, 50);
          }}
          style={{ cursor: "pointer", textDecoration: "underline" }}
        >
          Shop {cups[activeCup].name}
      </span>
        
      </button>
      <style>
        {`
        .cup-carousel::-webkit-scrollbar { display: none; }
        @media (max-width: 700px) {
          .cup-carousel-container {
            padding: 1em 0 0.5em 0 !important;
          }
          .cup-carousel {
            gap: 0.5em !important;
            min-height: 7em !important;
          }
          .cup-card {
            min-width: 3.5em !important;
            max-width: 5em !important;
            font-size: 0.9em !important;
            padding: 0.4em 0.5em 0.7em 0.5em !important;
          }
          .cup-card img {
            width: 2.2em !important;
            height: 2.2em !important;
          }
          .carousel-product-button {
            font-size: 1em !important;
            padding: 0.5em 1.2em !important;
            margin-top: 1.2em !important;
          }
        }
        `}
      </style>
    </div>
  );
}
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

  // Preload all hero and category images to fix late loading
  useEffect(() => {
    const allImages = [
      ...heroImages,
      wmap,
      cup1, cup2, cup3, cup4, cup5, cup6, cup7, cup8, cup9, cup10,
      catAll, cat35_40, cat50_ic_wati, cat50, cat65, cat65sp, cat75, cat75sp,
      cat100, cat100sp, cat100_ic_wati, cat180, cat180sp, cat200, cat200sp,
      cat200long, cat200longsp, cat250spcut, cat300sp, catMachines
    ];
    allImages.forEach(src => {
      const img = new window.Image();
      img.src = src;
    });
  }, [heroImages]);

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

  // SEO meta description and keywords
  const metaDescription =
    "RadheDispoWorld Paper Cup: Premium eco-friendly paper cups, custom printed packaging, and sustainable solutions. Trusted by businesses in UAE, USA, Canada, UK, Australia and worldwide. Explore our full range of paper cups and packaging products.";
  const metaKeywords =
    "paper cups, eco-friendly cups, custom printed cups, sustainable packaging, disposable cups, RadheDispoWorld, paper cup manufacturer, export paper cups, biodegradable cups, food packaging, custom logo cups, India, UAE, USA, Canada, UK, Australia";

  return (
    <div className="home-container">
      <Helmet>
        <title>RadheDispoWorld Paper Cup | Eco-Friendly Paper Cups & Custom Packaging Manufacturer</title>
        <meta name="description" content={metaDescription} />
        <meta name="keywords" content={metaKeywords} />
        <meta property="og:title" content="RadheDispoWorld Paper Cup | Eco-Friendly Paper Cups & Custom Packaging Manufacturer" />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:image" content={hero1} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://radhesdispoworld.com/" />
        <link rel="canonical" href="https://radhesdispoworld.com/" />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="RadheDispoWorld Paper Cup" />
        <html lang="en" />
      </Helmet>
      {/* Hero Section */}
      <section className="hero-section">
        <div
          className="hero-background"
          style={{ backgroundImage: `url(${heroImages[currentHeroIndex]})` }}
        ></div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h2>Best From Day One</h2>
          <h1>
            <span itemProp="headline">Packaging with Purpose</span>
          </h1>
          <p itemProp="description">
            Premium eco-friendly paper cups for a sustainable tomorrow.
          </p>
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
        aria-label="Activate voice assistant"
      >
        🎤
      </button>
      <div className="voice-output" aria-live="polite">
        {voiceOutput || "Click 🎤 and say 'open product page'"}
      </div>

      {/* Categories */}
      <section className="categories-section">
        <h2 className="section-title" style={{ textAlign: "center", marginBottom: "50px" }}>
          <span>Browse Our Categories</span>
        </h2>
        <div className="categories-container">
          <div className="categories-marquee" aria-label="Product categories">
            <div className="categories-marquee-inner">
              {categories.concat(categories).map((cat, idx) => (
                <a
                  key={idx}
                  href="/products"
                  className="category-item"
                  title={`View ${cat.name} products`}
                  aria-label={`View ${cat.name} products`}
                >
                  <img
                    src={cat.img}
                    alt={cat.name + " paper cup category"}
                    className="category-image"
                    loading="eager"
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
        <h2 className="section-title">
          <span>Our Premium Cup Selection</span>
        </h2>
        <p style={{ fontSize: "1.15rem", color: "#64748b", marginBottom: "50px", maxWidth: "650px", margin: "0 auto 50px", lineHeight: "1.7" }}>
          Discover our premium collection of eco-friendly paper cups, crafted with excellence
        </p>
        <CupClock />
      </section>

      <section style={{ textAlign: "center", padding: "100px 20px 80px", background: "#f8fafc" }}>
        <h2 className="section-title" style={{ marginBottom: "20px" }}>Experience Our Products</h2>
        <p style={{ fontSize: "1.15rem", color: "#64748b", marginBottom: "50px", lineHeight: "1.7" }}>
          Explore our products in 3D or browse our comprehensive catalog
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: "2em", flexWrap: "wrap", margin: "0" }}>
          <button
            style={{
              background: "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
              color: "#d4af37",
              border: "2px solid #d4af37",
              borderRadius: "50px",
              padding: "1em 2.5em",
              fontWeight: "bold",
              fontSize: "1.1em",
              boxShadow: "0 8px 24px rgba(30, 41, 59, 0.3)",
              cursor: "pointer",
              transition: "all 0.3s ease",
              outline: "none",
              textTransform: "uppercase",
              letterSpacing: "1px"
            }}
            onClick={() => window.location.href = "/view"}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow = "0 12px 32px rgba(212, 175, 55, 0.5)";
              e.currentTarget.style.background = "linear-gradient(135deg, #d4af37 0%, #b8941e 100%)";
              e.currentTarget.style.color = "#1a202c";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 24px rgba(30, 41, 59, 0.3)";
              e.currentTarget.style.background = "linear-gradient(135deg, #1e293b 0%, #334155 100%)";
              e.currentTarget.style.color = "#d4af37";
            }}
            aria-label="View 3D Model"
          >
            🎯 View 3D Model
          </button>
          <button
            style={{
              background: "linear-gradient(135deg, #d4af37 0%, #b8941e 100%)",
              color: "#1a202c",
              border: "none",
              borderRadius: "50px",
              padding: "1em 2.5em",
              fontWeight: "bold",
              fontSize: "1.1em",
              boxShadow: "0 8px 24px rgba(212, 175, 55, 0.4)",
              cursor: "pointer",
              transition: "all 0.3s ease",
              outline: "none",
              textTransform: "uppercase",
              letterSpacing: "1px"
            }}
            onClick={() => window.location.href = "/products"}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow = "0 12px 32px rgba(212, 175, 55, 0.6)";
              e.currentTarget.style.background = "linear-gradient(135deg, #b8941e 0%, #9c7d1a 100%)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 24px rgba(212, 175, 55, 0.4)";
              e.currentTarget.style.background = "linear-gradient(135deg, #d4af37 0%, #b8941e 100%)";
            }}
            aria-label="Explore Products"
          >
            🛍️ Explore Products
          </button>
          <button
            style={{
              background: "#fff",
              color: "#1e293b",
              border: "2px solid #1e293b",
              borderRadius: "50px",
              padding: "1em 2.5em",
              fontWeight: "bold",
              fontSize: "1.1em",
              boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)",
              cursor: "pointer",
              transition: "all 0.3s ease",
              outline: "none",
              textTransform: "uppercase",
              letterSpacing: "1px"
            }}
            onClick={() => window.location.href = "/contact"}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow = "0 12px 32px rgba(30, 41, 59, 0.3)";
              e.currentTarget.style.background = "#1e293b";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 24px rgba(0, 0, 0, 0.1)";
              e.currentTarget.style.background = "#fff";
              e.currentTarget.style.color = "#1e293b";
            }}
            aria-label="Contact Us"
          >
            📞 Contact Us
          </button>
        </div>
      </section>

      {/* Brand Section */}
      <section
        className="brand-section"
        style={{ backgroundImage: `url(${heroImages[1]})` }}
      >
        <div className="overlay"></div>
        <div className="container content">
          <h1 className="section-title">
            <span>Make Your Brand Stand Out</span>
          </h1>
          <p className="section-description">
            At <strong style={{ color: "#d4af37" }}>RadheDispoWorld Paper Cup</strong>, we offer fully customizable options to
            help you showcase your logo, colors, and messaging directly on your
            packaging. Whether you're running a café, food truck, or global
            chain, our custom prints turn every product into a memorable brand experience.
          </p>
          <div className="divider"></div>
          <div className="contact-info">
            <p className="contact-text">
              <a
                href="/contact"
                aria-label="Contact Us"
              >
                📧 Contact Us
              </a>
              <span style={{ color: "#94a3b8", margin: "0 12px", fontSize: "1.2rem" }}>•</span>
              <a
                href="https://www.google.com/maps/place/RADHE+PEPAR+CUP+(RADHE+DISPOWORLD)/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Our Location on Google Maps"
              >
                📍 View Location
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Global Section */}
      <section className="global-section">
        <div className="container">
          <h1 className="section-title">
            <span>Trusted Across Borders</span>
          </h1>
          <p className="section-subtitle">
            Delivering sustainable packaging solutions worldwide
          </p>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <img src={wmap} alt="World Map showing export countries" className="world-map-image" loading="eager" />
            <p
              className="section-description"
              style={{
                maxWidth: 750,
                color: "#e2e8f0",
                padding: "2.5em",
                borderRadius: "24px",
                fontSize: "1.15rem",
                lineHeight: "1.9",
                marginTop: "20px"
              }}
            >
              <strong style={{ color: "#d4af37" }}>RadheDispoWorld Paper Cup</strong> proudly exports to <strong style={{ color: "#d4af37" }}>UAE, USA, Canada, UK, Australia</strong> and beyond—serving businesses worldwide with consistent quality, innovative designs, and eco-conscious packaging solutions.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
export default Home;
