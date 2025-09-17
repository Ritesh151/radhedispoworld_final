import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Admin.css";

// Fixed categories
const categories = [
  "All Categories",
  "Paper Cups Machinary",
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
];

const Admin = () => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [pricePerPiece, setPricePerPiece] = useState("");
  const [pricePerPacket, setPricePerPacket] = useState("");
  const [packetSize, setPacketSize] = useState("");
  const [price, setPrice] = useState("");
  const [availability, setAvailability] = useState("In Stock");
  const [description, setDescription] = useState("");
  const [specifications, setSpecifications] = useState("");
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();

  // Check authentication
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isAdminLoggedIn");
    if (!isLoggedIn) {
      navigate("/admin-login");
    }
  }, [navigate]);

  // Load products from localStorage
  useEffect(() => {
    const existingProducts = JSON.parse(localStorage.getItem("products")) || [];
    setProducts(existingProducts);
  }, []);

  const handleAddProduct = () => {
    if (!name || !category) {
      alert("Please enter product name and category");
      return;
    }

    // Parse specifications from textarea
    const specsArray = specifications 
      ? specifications.split('\n').filter(spec => spec.trim() !== '')
      : [];

    const newProduct = {
      id: editingId || Date.now(),
      name,
      category,
      image: image || "https://via.placeholder.com/150",
      availability,
      description,
      specifications: specsArray
    };

    // Add pricing information based on category
    if (category !== "Paper Cups Machinary") {
      newProduct.pricePerPiece = pricePerPiece ? parseFloat(pricePerPiece) : undefined;
      newProduct.pricePerPacket = pricePerPacket ? parseFloat(pricePerPacket) : undefined;
      newProduct.packetSize = packetSize ? parseInt(packetSize) : 1000;
    } else {
      newProduct.price = price ? parseFloat(price) : undefined;
    }

    let updatedProducts;
    if (editingId) {
      updatedProducts = products.map((product) =>
        product.id === editingId ? newProduct : product
      );
      setEditingId(null);
    } else {
      updatedProducts = [...products, newProduct];
    }

    localStorage.setItem("products", JSON.stringify(updatedProducts));
    setProducts(updatedProducts);

    alert(`Product ${editingId ? "updated" : "added"} successfully ✅`);
    resetForm();
  };

  const handleEditProduct = (product) => {
    setName(product.name);
    setCategory(product.category);
    setImage(product.image);
    setAvailability(product.availability || "In Stock");
    setDescription(product.description || "");
    setSpecifications(product.specifications ? product.specifications.join('\n') : "");
    
    if (product.pricePerPiece) setPricePerPiece(product.pricePerPiece);
    if (product.pricePerPacket) setPricePerPacket(product.pricePerPacket);
    if (product.packetSize) setPacketSize(product.packetSize);
    if (product.price) setPrice(product.price);
    
    setEditingId(product.id);
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      const updatedProducts = products.filter((product) => product.id !== id);
      localStorage.setItem("products", JSON.stringify(updatedProducts));
      setProducts(updatedProducts);
      alert("Product deleted successfully");

      if (editingId === id) {
        resetForm();
        setEditingId(null);
      }
    }
  };

  const resetForm = () => {
    setName("");
    setCategory("");
    setImage("");
    setPricePerPiece("");
    setPricePerPacket("");
    setPacketSize("");
    setPrice("");
    setAvailability("In Stock");
    setDescription("");
    setSpecifications("");
  };

  const handleLogout = () => {
    localStorage.removeItem("isAdminLoggedIn");
    navigate("/admin-login");
  };

  return (
    <div className="admin-dashboard-container">
      <div className="admin-dashboard">
        {/* Header */}
        <div className="admin-header">
          <h1 className="admin-title">⚙️ Admin Dashboard</h1>
          <button onClick={handleLogout} className="admin-logout-button">
            Logout
          </button>
        </div>

        <div className="admin-content">
          {/* Add/Edit Product Form */}
          <div className="admin-form-section">
            <h2 className="admin-form-title">
              {editingId ? "Edit Product" : "Add New Product"}
            </h2>
            <div className="admin-form-grid">
              <div className="admin-form-group">
                <label className="admin-form-label">Product Name</label>
                <input
                  type="text"
                  placeholder="Product Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="admin-form-input"
                />
              </div>
              <div className="admin-form-group">
                <label className="admin-form-label">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="admin-form-input"
                >
                  <option value="">Select Category</option>
                  {categories.map((cat, idx) => (
                    <option key={idx} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Pricing Fields */}
            {category && category !== "Paper Cups Machinary" && (
              <div className="admin-form-grid">
                <div className="admin-form-group">
                  <label className="admin-form-label">Price per Piece (₹)</label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={pricePerPiece}
                    onChange={(e) => setPricePerPiece(e.target.value)}
                    className="admin-form-input"
                  />
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Price per Packet (₹)</label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={pricePerPacket}
                    onChange={(e) => setPricePerPacket(e.target.value)}
                    className="admin-form-input"
                  />
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Pieces per Packet</label>
                  <input
                    type="number"
                    placeholder="1000"
                    value={packetSize}
                    onChange={(e) => setPacketSize(e.target.value)}
                    className="admin-form-input"
                  />
                </div>
              </div>
            )}

            {category === "Paper Cups Machinary" && (
              <div className="admin-form-group">
                <label className="admin-form-label">Price (₹)</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="admin-form-input"
                />
              </div>
            )}

            <div className="admin-form-grid">
              <div className="admin-form-group">
                <label className="admin-form-label">Availability</label>
                <select
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value)}
                  className="admin-form-input"
                >
                  <option value="In Stock">In Stock</option>
                  <option value="Out of Stock">Out of Stock</option>
                  <option value="Pre-order">Pre-order</option>
                </select>
              </div>
            </div>

            <div className="admin-form-group">
              <label className="admin-form-label">Description</label>
              <textarea
                placeholder="Product description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="admin-form-input"
                rows="3"
              />
            </div>

            <div className="admin-form-group">
              <label className="admin-form-label">Specifications (one per line)</label>
              <textarea
                placeholder="Specification 1\nSpecification 2\nSpecification 3"
                value={specifications}
                onChange={(e) => setSpecifications(e.target.value)}
                className="admin-form-input"
                rows="4"
              />
            </div>

            <div className="admin-form-group">
              <label className="admin-form-label">Product Image</label>
              <input
                type="file"
                accept="image/*"
                className="admin-form-input"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      setImage(reader.result);
                    };
                    reader.readAsDataURL(file);
                  }
                }}
              />
              <div style={{ margin: "0.5rem 0" }}>or</div>
              <input
                type="text"
                placeholder="Image URL"
                value={image && image.startsWith("data:") ? "" : image}
                onChange={(e) => setImage(e.target.value)}
                className="admin-form-input"
              />
              {image && (
                <div style={{ marginTop: "0.5rem" }}>
                  <img
                    src={image}
                    alt="Preview"
                    style={{
                      maxWidth: "120px",
                      maxHeight: "120px",
                      borderRadius: "0.5rem",
                      border: "1px solid #eee",
                    }}
                  />
                </div>
              )}
            </div>
            <div className="admin-form-actions">
              <button
                onClick={handleAddProduct}
                className={editingId ? "admin-update-button" : "admin-add-button"}
              >
                {editingId ? "Update Product" : "Add Product"}
              </button>
              {editingId && (
                <button
                  onClick={() => {
                    resetForm();
                    setEditingId(null);
                  }}
                  className="admin-cancel-button"
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </div>

          {/* Products List */}
          <div className="admin-products-section">
            <h2 className="admin-products-title">
              Manage Products ({products.length})
            </h2>
            {products.length === 0 ? (
              <div className="admin-empty-state">
                <p>No products found. Add your first product above.</p>
              </div>
            ) : (
              <div className="admin-products-grid">
                {products.map((product) => (
                  <div key={product.id} className="admin-product-card">
                    <div className="admin-product-image-container">
                      <img
                        src={product.image || "https://via.placeholder.com/150"}
                        alt={product.name}
                        className="admin-product-image"
                      />
                    </div>
                    <div className="admin-product-details">
                      <h3 className="admin-product-name">{product.name}</h3>
                      <p className="admin-product-category">
                        Category: {product.category}
                      </p>
                      {product.pricePerPiece && product.pricePerPacket && (
                        <p className="admin-product-price">
                          ₹{product.pricePerPiece}/pc | ₹{product.pricePerPacket}/packet
                        </p>
                      )}
                      {product.price && (
                        <p className="admin-product-price">₹{product.price}</p>
                      )}
                      <div className="admin-product-actions">
                        <button
                          onClick={() => handleEditProduct(product)}
                          className="admin-edit-button"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product.id)}
                          className="admin-delete-button"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;