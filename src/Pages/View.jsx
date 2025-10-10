import React, { Suspense, useState, useRef, useEffect } from "react";
import "./View.css";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF, Bounds, useBounds } from "@react-three/drei";

// Array of cup models (1.glb to 5.glb)
const cupModels = [
  {
    name: "Classic 180ml",
    file: "/GLB/1.glb",
    desc: "Perfect for tea, coffee, and cold drinks.",
  },
  {
    name: "Premium 150ml",
    file: "/GLB/2.glb",
    desc: "Ideal for events and parties.",
  },
  {
    name: "Eco 200ml",
    file: "/GLB/3.glb",
    desc: "Eco-friendly and sturdy for all uses.",
  },
  {
    name: "Jumbo 250ml",
    file: "/GLB/4.glb",
    desc: "Great for large servings and shakes.",
  },
  {
    name: "Taster 100ml",
    file: "/GLB/5.glb",
    desc: "Small, handy, and perfect for samples.",
  },
];

// 3D Model Loader with bounds fitting
function Model({ url, animate }) {
  const { scene } = useGLTF(url, true);
  const ref = useRef();

  // Animate rotation and bounce
  useFrame(() => {
    if (animate && ref.current) {
      ref.current.rotation.y += 0.03;
      ref.current.position.y = Math.sin(Date.now() * 0.0025) * 0.1;
    }
  });

  // Fit the model to the bounds on mount
  const bounds = useBounds();
  useEffect(() => {
    if (ref.current) {
      bounds.refresh(ref.current).fit();
    }
    // eslint-disable-next-line
  }, [url]);

  return (
    <group ref={ref}>
      <primitive object={scene} />
    </group>
  );
}

// Canvas wrapper to fit model to view
function FittedCanvas({ children }) {
  return (
    <Bounds fit clip observe margin={1.1}>
      {children}
    </Bounds>
  );
}

const View = () => {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);

  // Swipe support for mobile
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].screenX;
  };
  const handleTouchEnd = (e) => {
    touchEndX.current = e.changedTouches[0].screenX;
    if (touchStartX.current !== null && touchEndX.current !== null) {
      const diff = touchEndX.current - touchStartX.current;
      if (Math.abs(diff) > 40) {
        if (diff > 0) prevModel();
        else nextModel();
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  // Animated carousel navigation
  const nextModel = () => {
    setAnimating(true);
    setTimeout(() => {
      setActive((prev) => (prev + 1) % cupModels.length);
      setAnimating(false);
    }, 250);
  };
  const prevModel = () => {
    setAnimating(true);
    setTimeout(() => {
      setActive((prev) => (prev - 1 + cupModels.length) % cupModels.length);
      setAnimating(false);
    }, 250);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowLeft") prevModel();
      if (e.key === "ArrowRight") nextModel();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
    // eslint-disable-next-line
  }, []);

  return (
    <div className="view3d-main-container">
      <h1 className="view3d-title">Showcase Cups in 3D</h1>
      <div
        className="view3d-carousel"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Carousel Controls */}
        <button
          className="view3d-arrow left"
          onClick={prevModel}
          aria-label="Previous cup"
        >
          &#8592;
        </button>
        <div className={`view3d-canvas-wrapper${animating ? " animating" : ""}`}>
          <Suspense
            fallback={
              <div className="view3d-loading">Loading 3D Model...</div>
            }
          >
            <Canvas
              style={{
                width: "100%",
                height: "100%",
                background: "#f8fafc",
                borderRadius: "1.2em",
                boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
                touchAction: "none",
                // Remove overflow to allow full fit
                overflow: "visible",
              }}
              camera={{ position: [0, 0, 5], fov: 35, near: 0.1, far: 100 }}
              frameloop="demand"
              onCreated={({ camera, gl, scene }) => {
                // Set background to transparent for better fit
                gl.setClearColor("#f8fafc");
              }}
            >
              <ambientLight intensity={0.9} />
              <directionalLight position={[2, 2, 2]} intensity={0.8} />
              <FittedCanvas>
                <Model url={cupModels[active].file} animate={true} />
              </FittedCanvas>
              <OrbitControls
                enablePan={true}
                enableZoom={true}
                enableRotate={true}
                maxPolarAngle={Math.PI / 1.8}
                minPolarAngle={0}
                makeDefault
                // Set min/max distance for better zoom control
                minDistance={2.2}
                maxDistance={7}
                // Center the model
                target={[0, 0, 0]}
              />
            </Canvas>
          </Suspense>
        </div>
        <button
          className="view3d-arrow right"
          onClick={nextModel}
          aria-label="Next cup"
        >
          &#8594;
        </button>
      </div>
      {/* Cup Info */}
      <div className="view3d-info">
        <h2 className="view3d-cupname">{cupModels[active].name}</h2>
        <p className="view3d-cupdesc">{cupModels[active].desc}</p>
        <div className="view3d-dots">
          {cupModels.map((_, idx) => (
            <button
              key={idx}
              className={`view3d-dot${active === idx ? " active" : ""}`}
              onClick={() => setActive(idx)}
              aria-label={`Show ${cupModels[idx].name}`}
            />
          ))}
        </div>
      </div>
      {/* Responsive & UI Styles */}
      <style>
        {`
        .view3d-main-container {
          min-height: 100vh;
          width: 100vw;
          max-width: 100vw;
          background: linear-gradient(135deg, #f8fafc 60%, #e0e7ef 100%);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          padding: 0;
          box-sizing: border-box;
        }
        .view3d-title {
          text-align: center;
          font-size: 2.1em;
          font-weight: 700;
          margin: 1.2em 0 0.5em 0;
          color: #2d3748;
          letter-spacing: 0.01em;
        }
        .view3d-carousel {
          width: 100%;
          max-width: 420px;
          min-width: 0;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          background: #fff;
          border-radius: 1.5em;
          box-shadow: 0 8px 32px rgba(0,0,0,0.08);
          padding: 0.5em 0.2em;
          min-height: 340px;
          height: 60vw;
          max-height: 420px;
          transition: box-shadow 0.2s;
        }
        .view3d-canvas-wrapper {
          width: 100%;
          height: 340px;
          min-width: 0;
          min-height: 220px;
          max-width: 340px;
          max-height: 420px;
          margin: 0 0.5em;
          background: none;
          border-radius: 1.2em;
          box-shadow: none;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.25s cubic-bezier(.4,2,.6,1), opacity 0.2s;
          overflow: visible;
        }
        .view3d-canvas-wrapper.animating {
          opacity: 0.7;
          transform: scale(0.97) translateY(10px);
        }
        .view3d-arrow {
          background: #f1f5f9;
          border: none;
          color: #2d3748;
          font-size: 2em;
          border-radius: 50%;
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 0.1em;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
          transition: background 0.15s, box-shadow 0.15s;
          z-index: 2;
        }
        .view3d-arrow:active {
          background: #e2e8f0;
        }
        .view3d-arrow.left { left: 0; }
        .view3d-arrow.right { right: 0; }
        .view3d-loading {
          width: 100%;
          text-align: center;
          color: #64748b;
          font-size: 1.1em;
          padding: 2em 0;
        }
        .view3d-info {
          width: 100%;
          max-width: 420px;
          margin: 1.2em auto 0 auto;
          background: none;
          text-align: center;
        }
        .view3d-cupname {
          font-size: 1.25em;
          font-weight: 600;
          color: #1e293b;
          margin: 0.2em 0 0.1em 0;
        }
        .view3d-cupdesc {
          font-size: 1em;
          color: #475569;
          margin: 0 0 0.7em 0;
        }
        .view3d-dots {
          display: flex;
          justify-content: center;
          gap: 0.5em;
          margin: 0.5em 0 0 0;
        }
        .view3d-dot {
          width: 13px;
          height: 13px;
          border-radius: 50%;
          background: #cbd5e1;
          border: none;
          outline: none;
          cursor: pointer;
          transition: background 0.2s, transform 0.2s;
        }
        .view3d-dot.active {
          background: #2563eb;
          transform: scale(1.18);
        }
        /* Mobile Responsive */
        @media (max-width: 700px) {
          .view3d-main-container {
            padding: 0.2em !important;
          }
          .view3d-title {
            font-size: 1.25em;
            margin-top: 0.7em;
          }
          .view3d-carousel {
            min-height: 220px !important;
            height: 60vw !important;
            max-height: 320px !important;
            padding: 0.2em 0 !important;
            border-radius: 1em !important;
          }
          .view3d-canvas-wrapper {
            height: 180px !important;
            max-width: 180px !important;
            max-height: 220px !important;
            border-radius: 0.8em !important;
          }
          .view3d-arrow {
            font-size: 1.3em !important;
            width: 34px !important;
            height: 34px !important;
          }
          .view3d-info {
            max-width: 98vw !important;
            margin-top: 0.7em !important;
          }
          .view3d-cupname {
            font-size: 1em !important;
          }
          .view3d-cupdesc {
            font-size: 0.95em !important;
          }
        }
        @media (max-width: 400px) {
          .view3d-canvas-wrapper {
            height: 120px !important;
            max-width: 120px !important;
            max-height: 140px !important;
          }
        }
        `}
      </style>
    </div>
  );
};

export default View;
