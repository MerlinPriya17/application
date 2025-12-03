import React, { useState } from "react";

const productsData = [
  { id: 1, name: "Smartphone", category: "Electronics", price: 15000, img: "https://via.placeholder.com/150" },
  { id: 2, name: "Headphones", category: "Electronics", price: 2000, img: "/images/headphone.jpg" },
  { id: 3, name: "Shoes", category: "Fashion", price: 2500, img: "https://via.placeholder.com/150" },
  { id: 4, name: "T-Shirt", category: "Fashion", price: 500, img: "https://via.placeholder.com/150" },
  { id: 5, name: "Chair", category: "Furniture", price: 3000, img: "https://via.placeholder.com/150" },
];

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("None"); 
  const [priceRange, setPriceRange] = useState(20000);
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount(cartCount + 1);
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setSortOrder("None");
    setPriceRange(20000);
  };

  let filteredProducts = productsData.filter((product) => {
    return (
      (category === "All" || product.category === category) &&
      product.name.toLowerCase().includes(search.toLowerCase()) &&
      product.price <= priceRange
    );
  });

  if (sortOrder === "low-high") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "high-low") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ display: "flex", justifyContent: "space-between" }}>
        Product List  
        <span style={{ background: "black", color: "white", padding: "8px 15px", borderRadius: "20px" }}>
          Cart: {cartCount}
        </span>
      </h1>

      {/* Filters */}
      <div style={{ marginBottom: "20px", display: "flex", gap: "20px", flexWrap: "wrap" }}>
        
        <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "10px", width: "200px" }}
        />

        {/* Category Filter */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ padding: "10px" }}
        >
          <option value="All">All</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
          <option value="Furniture">Furniture</option>
        </select>

        {/* Sorting */}
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          style={{ padding: "10px" }}
        >
          <option value="None">Sort By</option>
          <option value="low-high">Price: Low → High</option>
          <option value="high-low">Price: High → Low</option>
        </select>

        {/* Price Range */}
        <div>
          <label>Max Price: ₹{priceRange}</label>
          <input
            type="range"
            min="500"
            max="20000"
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            style={{ width: "200px" }}
          />
        </div>

        {/* Clear Button */}
        <button
          onClick={clearFilters}
          style={{
            padding: "10px 20px",
            background: "red",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Clear Filters
        </button>
      </div>

      {/* Product Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {filteredProducts.length === 0 ? (
          <h3>No products found</h3>
        ) : (
          filteredProducts.map((product) => (
            <div
              key={product.id}
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                borderRadius: "10px",
                textAlign: "center",
                boxShadow: "0 0 10px rgba(0,0,0,0.1)",
              }}
            >
              <img
                src={product.img}
                alt={product.name}
                style={{ width: "100%", borderRadius: "10px" }}
              />
              <h3>{product.name}</h3>
              <p>Category: {product.category}</p>
              <h4>₹ {product.price}</h4>
              <button
                onClick={handleAddToCart}
                style={{
                  padding: "10px",
                  width: "100%",
                  background: "black",
                  color: "white",
                  border: "none",
                  marginTop: "10px",
                  borderRadius: "5px",
                }}
              >
                Add to Cart
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
