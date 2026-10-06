import { useEffect, useState, useMemo } from "react";
import "./App.css";

// SVG Icon Components
const Icons = {
  Box: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
      <line x1="12" y1="22.08" x2="12" y2="12"></line>
    </svg>
  ),
  Plus: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  ),
  Trash: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6"></polyline>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
      <line x1="10" y1="11" x2="10" y2="17"></line>
      <line x1="14" y1="11" x2="14" y2="17"></line>
    </svg>
  ),
  Search: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
  ),
  Tag: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
      <line x1="7" y1="7" x2="7.01" y2="7"></line>
    </svg>
  ),
  Rupee: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 3h12"></path>
      <path d="M6 8h12"></path>
      <path d="M6 13l8.5 8"></path>
      <path d="M6 13h3a4 4 0 0 0 0-8"></path>
    </svg>
  ),
  Folder: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
    </svg>
  ),
  Refresh: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 4 23 10 17 10"></polyline>
      <polyline points="1 20 1 14 7 14"></polyline>
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
    </svg>
  ),
  Table: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="3" y1="9" x2="21" y2="9"></line>
      <line x1="3" y1="15" x2="21" y2="15"></line>
      <line x1="9" y1="3" x2="9" y2="21"></line>
    </svg>
  ),
  Grid: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7"></rect>
      <rect x="14" y="3" width="7" height="7"></rect>
      <rect x="14" y="14" width="7" height="7"></rect>
      <rect x="3" y="14" width="7" height="7"></rect>
    </svg>
  ),
  Sparkles: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path>
      <path d="M5 3v4"></path>
      <path d="M19 17v4"></path>
      <path d="M3 5h4"></path>
      <path d="M17 19h4"></path>
    </svg>
  ),
  Check: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  )
};

const CATEGORY_CHIPS = ["Electronics", "Clothing", "Grocery", "Footwear", "Accessories", "Home Decor"];

function getCategoryClass(cat = "") {
  const c = cat.toLowerCase();
  if (c.includes("elect") || c.includes("tech") || c.includes("gadget")) return "cat-tag-electronics";
  if (c.includes("cloth") || c.includes("fashion") || c.includes("wear")) return "cat-tag-clothing";
  if (c.includes("food") || c.includes("groc") || c.includes("snack")) return "cat-tag-food";
  if (c.includes("book") || c.includes("station")) return "cat-tag-books";
  if (c.includes("home") || c.includes("decor") || c.includes("furn")) return "cat-tag-home";
  return "cat-tag-default";
}

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverOnline, setServerOnline] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState("table"); // 'table' | 'grid'
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  // Get Products from backend
  const getProducts = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:5001/api/products");
      if (!response.ok) throw new Error("Failed to fetch");
      const data = await response.json();
      setProducts(data);
      setServerOnline(true);
    } catch (err) {
      console.error(err);
      setServerOnline(false);
      showToast("Backend connection failed. Make sure Express server is running on port 5001.", "danger");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  // Add Product
  const addProduct = async (e) => {
    e.preventDefault();

    if (!name.trim() || !price || !category.trim()) {
      showToast("Please fill in all product fields", "danger");
      return;
    }

    setIsSubmitting(true);
    const product = {
      name: name.trim(),
      price: price,
      category: category.trim(),
    };

    try {
      const res = await fetch("http://localhost:5001/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(product),
      });

      if (!res.ok) throw new Error("Failed to add product");

      setName("");
      setPrice("");
      setCategory("");
      showToast(`✨ "${product.name}" added successfully!`, "success");
      getProducts();
    } catch (err) {
      console.error(err);
      showToast("Error adding product. Check backend server.", "danger");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete Product
  const deleteProduct = async (id, prodName = "Product") => {
    try {
      const res = await fetch(`http://localhost:5001/api/products/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete");

      showToast(`🗑️ "${prodName}" deleted`, "info");
      getProducts();
    } catch (err) {
      console.error(err);
      showToast("Failed to delete product.", "danger");
    }
  };

  // Statistics Calculations
  const stats = useMemo(() => {
    const totalItems = products.length;
    const totalWorth = products.reduce((acc, p) => acc + (parseFloat(p.price) || 0), 0);
    const uniqueCategories = new Set(products.map((p) => p.category?.trim().toLowerCase()).filter(Boolean)).size;
    const avgPrice = totalItems > 0 ? (totalWorth / totalItems).toFixed(1) : 0;

    return { totalItems, totalWorth, uniqueCategories, avgPrice };
  }, [products]);

  // Unique category list for filter
  const categoryOptions = useMemo(() => {
    const cats = Array.from(new Set(products.map((p) => p.category?.trim()).filter(Boolean)));
    return ["all", ...cats];
  }, [products]);

  // Filter & Sort products
  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        const matchesSearch =
          product.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          String(product.id).includes(searchQuery);

        const matchesCat =
          selectedCategory === "all" ||
          product.category?.toLowerCase() === selectedCategory.toLowerCase();

        return matchesSearch && matchesCat;
      })
      .sort((a, b) => {
        if (sortBy === "price-low") return (parseFloat(a.price) || 0) - (parseFloat(b.price) || 0);
        if (sortBy === "price-high") return (parseFloat(b.price) || 0) - (parseFloat(a.price) || 0);
        if (sortBy === "name-asc") return (a.name || "").localeCompare(b.name || "");
        if (sortBy === "oldest") return a.id - b.id;
        return b.id - a.id; // newest first by default
      });
  }, [products, searchQuery, selectedCategory, sortBy]);

  return (
    <div className="app-container">
      {/* Toast Notification */}
      {toast && (
        <div className="toast-container">
          <div className={`toast toast-${toast.type} animate-fade-in`}>
            {toast.type === "success" && <Icons.Check />}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="header">
        <div className="brand-section">
          <div className="brand-icon">
            <Icons.Box />
          </div>
          <div className="brand-title-group">
            <h1>Product Hub</h1>
            <div className="brand-subtitle">
              <span>Enterprise Inventory Manager</span>
              <span className="brand-badge">Express & React API</span>
            </div>
          </div>
        </div>

        <div className="header-actions">
          <div className={`status-badge ${serverOnline ? "online" : "offline"}`}>
            <span className="status-dot"></span>
            <span>{serverOnline ? "Backend Live (Port 5001)" : "Backend Offline"}</span>
          </div>

          <button
            className="btn-icon-action"
            title="Refresh Products"
            onClick={getProducts}
            disabled={loading}
          >
            <span className={loading ? "spin" : ""}>
              <Icons.Refresh />
            </span>
          </button>
        </div>
      </header>

      {/* KPI Metrics Dashboard Cards */}
      <section className="metrics-grid">
        <div className="stat-card stat-primary">
          <div className="stat-info">
            <span className="stat-label">Total Inventory</span>
            <span className="stat-value">{stats.totalItems} Items</span>
          </div>
          <div className="stat-icon">
            <Icons.Box />
          </div>
        </div>

        <div className="stat-card stat-emerald">
          <div className="stat-info">
            <span className="stat-label">Total Valuation</span>
            <span className="stat-value">
              ₹{stats.totalWorth.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
            </span>
          </div>
          <div className="stat-icon">
            <Icons.Rupee />
          </div>
        </div>

        <div className="stat-card stat-cyan">
          <div className="stat-info">
            <span className="stat-label">Categories</span>
            <span className="stat-value">{stats.uniqueCategories} Active</span>
          </div>
          <div className="stat-icon">
            <Icons.Folder />
          </div>
        </div>

        <div className="stat-card stat-amber">
          <div className="stat-info">
            <span className="stat-label">Average Price</span>
            <span className="stat-value">₹{stats.avgPrice}</span>
          </div>
          <div className="stat-icon">
            <Icons.Tag />
          </div>
        </div>
      </section>

      {/* Main 2-Column Content Layout */}
      <div className="content-grid">
        {/* Left Column: Add Product Form */}
        <aside className="form-panel">
          <div className="panel-header">
            <h2 className="panel-title">
              <Icons.Sparkles /> Add New Product
            </h2>
            <p className="panel-desc">Register a new product directly into the database.</p>
          </div>

          <form className="product-form" onSubmit={addProduct}>
            {/* Name */}
            <div className="form-group">
              <label className="form-label">
                <Icons.Tag /> Product Title
              </label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <Icons.Tag />
                </span>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Wireless Noise Canceling Headphones"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Price */}
            <div className="form-group">
              <label className="form-label">
                <Icons.Rupee /> Price (INR)
              </label>
              <div className="input-wrapper">
                <span className="input-icon">₹</span>
                <input
                  type="number"
                  step="any"
                  className="form-input"
                  placeholder="0.00"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Category */}
            <div className="form-group">
              <label className="form-label">
                <Icons.Folder /> Category
              </label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <Icons.Folder />
                </span>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Electronics, Footwear..."
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                />
              </div>

              {/* Category Suggestion Chips */}
              <span className="category-chips-label">Quick Suggestions:</span>
              <div className="category-chips">
                {CATEGORY_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    className={`chip-btn ${category.toLowerCase() === chip.toLowerCase() ? "active" : ""}`}
                    onClick={() => setCategory(chip)}
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="form-actions">
              <button
                type="submit"
                className="btn-primary"
                disabled={isSubmitting}
              >
                <Icons.Plus />
                <span>{isSubmitting ? "Adding..." : "Add Product"}</span>
              </button>
              {(name || price || category) && (
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setName("");
                    setPrice("");
                    setCategory("");
                  }}
                >
                  Clear
                </button>
              )}
            </div>
          </form>
        </aside>

        {/* Right Column: Inventory Data & Table/Grid */}
        <main className="catalog-panel">
          {/* Controls & Search Toolbar */}
          <div className="catalog-toolbar">
            <div className="search-box">
              <span className="search-icon">
                <Icons.Search />
              </span>
              <input
                type="text"
                className="search-input"
                placeholder="Search products by title, category, ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="toolbar-controls">
              {/* Category Filter */}
              <select
                className="select-filter"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="all">All Categories ({products.length})</option>
                {categoryOptions
                  .filter((cat) => cat !== "all")
                  .map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
              </select>

              {/* Sort By */}
              <select
                className="select-filter"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="newest">Latest Added</option>
                <option value="oldest">Oldest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
              </select>

              {/* View Toggle */}
              <div className="view-toggle">
                <button
                  className={`toggle-btn ${viewMode === "table" ? "active" : ""}`}
                  onClick={() => setViewMode("table")}
                  title="Table View"
                >
                  <Icons.Table />
                </button>
                <button
                  className={`toggle-btn ${viewMode === "grid" ? "active" : ""}`}
                  onClick={() => setViewMode("grid")}
                  title="Grid Cards View"
                >
                  <Icons.Grid />
                </button>
              </div>
            </div>
          </div>

          {/* Table / Grid / Empty Display */}
          {filteredProducts.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon-wrap">
                <Icons.Box />
              </div>
              <h3 className="empty-title">No products found</h3>
              <p className="empty-subtitle">
                {products.length === 0
                  ? "Your inventory is currently empty. Use the form on the left to add your first product."
                  : "No items match your active search or filter criteria. Try resetting your search."}
              </p>
            </div>
          ) : viewMode === "table" ? (
            /* Table View */
            <div className="table-responsive">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Item ID</th>
                    <th>Product Title</th>
                    <th>Category</th>
                    <th>Unit Price</th>
                    <th style={{ textAlign: "right" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((product) => (
                    <tr key={product.id}>
                      <td>
                        <span className="id-badge">#{product.id}</span>
                      </td>

                      <td>
                        <div className="product-name-cell">
                          <div className="product-avatar">
                            {product.name ? product.name.charAt(0) : "P"}
                          </div>
                          <span className="product-name-text">{product.name}</span>
                        </div>
                      </td>

                      <td>
                        <span className={`category-tag ${getCategoryClass(product.category)}`}>
                          {product.category || "Uncategorized"}
                        </span>
                      </td>

                      <td>
                        <span className="price-text">
                          ₹{Number(product.price).toLocaleString("en-IN") || product.price}
                        </span>
                      </td>

                      <td style={{ textAlign: "right" }}>
                        <button
                          className="btn-delete"
                          onClick={() => deleteProduct(product.id, product.name)}
                          title="Delete product"
                        >
                          <Icons.Trash />
                          <span>Delete</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            /* Grid Cards View */
            <div className="cards-grid">
              {filteredProducts.map((product) => (
                <div key={product.id} className="product-item-card">
                  <div className="card-top">
                    <span className="id-badge">#{product.id}</span>
                    <span className={`category-tag ${getCategoryClass(product.category)}`}>
                      {product.category || "General"}
                    </span>
                  </div>

                  <div className="card-body">
                    <h3 className="card-title">{product.name}</h3>
                  </div>

                  <div className="card-footer">
                    <span className="price-text">
                      ₹{Number(product.price).toLocaleString("en-IN") || product.price}
                    </span>
                    <button
                      className="btn-delete"
                      onClick={() => deleteProduct(product.id, product.name)}
                      title="Delete product"
                    >
                      <Icons.Trash />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;