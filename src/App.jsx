import React, { useMemo, useState } from "react";
import ProductList from "./components/ProductList";
import DarkModeToggle from "./components/DarkModeToggle";
import Cart from "./components/Cart";

const App = () => {
  // [A] dark mode state
  const [darkMode, setDarkMode] = useState(false);

  // [B] cart state (array of products)
  const [cart, setCart] = useState([]);

  // [C] category state (matches <option> values below)
  const [category, setCategory] = useState("all");

  // demo products (uses your dropdown categories)
  const products = [
    { id: 1, name: "Apples", category: "Fruits" },
    { id: 2, name: "Milk", category: "Dairy" },
    { id: 3, name: "Bananas", category: "Fruits" },
    { id: 4, name: "Yogurt", category: "Dairy" },
  ];

  // add-to-cart handler
  const handleAddToCart = (product) => setCart((prev) => [...prev, product]);

  // filter products by selected category
  const visibleProducts = useMemo(() => {
    if (category === "all") return products;
    return products.filter((p) => p.category === category);
  }, [products, category]);

  // simple dark-mode styling (tests usually only check button text, but this helps visually)
  const appStyle = {
    minHeight: "100vh",
    padding: "1rem",
    backgroundColor: darkMode ? "#121212" : "#f7f7f9",
    color: darkMode ? "#f7f7f9" : "#121212",
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
  };

  return (
    <div className="App" style={appStyle}>
      <h1>🛒 Shopping App</h1>
      <p>
        Welcome! Your task is to implement filtering, cart management, and dark
        mode.
      </p>

      {/* Dark Mode Toggle */}
      <DarkModeToggle
        darkMode={darkMode}
        onToggle={() => setDarkMode((d) => !d)}
      />

      {/* Category Filter */}
      <div style={{ marginTop: ".75rem" }}>
        <label htmlFor="category">Filter by Category: </label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All</option>
          <option value="Fruits">Fruits</option>
          <option value="Dairy">Dairy</option>
        </select>
      </div>

      {/* Products (filtered) */}
      <ProductList products={visibleProducts} onAddToCart={handleAddToCart} />

      {/* Cart */}
      <Cart items={cart} />
    </div>
  );
};

export default App;
