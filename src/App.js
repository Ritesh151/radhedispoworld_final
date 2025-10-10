import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Helmet } from "react-helmet";

import Navbar from "./components/Navbar/Navbar.jsx";
import Home from "./Pages/Home/Home.jsx";
import Products from "./Pages/Product/Products.jsx";
import SingleProduct from "./Pages/Product/SingleProduct.jsx";

import About from "./Pages/About/About.jsx";
import Contact from "./Pages/Contact/Contact.jsx";
import Footer from "./components/Footer/Footer.jsx";
import View from "./Pages/View.jsx";
// import Admin from "./Pages/Product/Admin.jsx";
// import AdminLogin from "./Pages/Product/AdminLogin.jsx";
import Gallery from "./Pages/Gallery.jsx";

const categories = [
  "All Categories",
  "35/40 ML",
  "50 IC WATI",
  "50 ML",
  "65 ML",
  "65 SP",
  "75 ML",
  "75 SP",
  "100 ML",
  "100 SP",
  "100 IC WATI",
  "130 ML",
  "130 SP",
  "150 ML",
  "150 SP",
  "200 ML",
  "200 SP",
  "200 LONG",
  "200 LONG SP",
  "250 SP CUT",
  "300 SP",
  "Machines",
];

const generateProducts = () => {
  let id = 1;
  let products = [];
  categories.forEach((category) => {
    if (category !== "All Categories") {
      const count = 3 + Math.floor(Math.random() * 3);
      for (let i = 1; i <= count; i++) {
        products.push({
          id: id++,
          name: `${category} Product ${i}`,
          category: category,
          image: null,
        });
      }
    }
  });
  return products;
};

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const storedProducts = JSON.parse(localStorage.getItem("products"));
    if (storedProducts && storedProducts.length > 0) {
      setProducts(storedProducts);
    } else {
      const generatedProducts = generateProducts();
      setProducts(generatedProducts);
      localStorage.setItem("products", JSON.stringify(generatedProducts));
    }
  }, []);

  return (
    <Router>
      <Helmet>
        <title>My Product Store</title>
        <meta name="description" content="Browse our wide range of products including bottles, machines, and more. Find the best quality and variety for your needs." />
        <meta name="keywords" content="products, bottles, machines, categories, shop, buy, online store" />
        <meta name="author" content="Your Company Name" />
        <meta property="og:title" content="My Product Store" />
        <meta property="og:description" content="Browse our wide range of products including bottles, machines, and more." />
        <meta property="og:type" content="website" />
      </Helmet>
      <Navbar />
      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          {/* Pass products as prop to SingleProduct for detail page */}
          <Route path="/products/:id" element={<SingleProduct />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/view" element={<View />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
