import { useEffect, useMemo, useRef, useState } from "react";
import api from "../services/api";
import PropertyCard from "../components/PropertyCard";
import ProductDetails from "../components/ProductDetails";
import {
  CATEGORY_FILTERS,
  matchesCategory,
  toProductList,
} from "../utils/category";

const Home = ({ token, darkMode }) => {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [myBookings, setMyBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const searchRef = useRef(null);

  // Load all products (and my bookings) - products are NEVER hidden because of a bookings error
  useEffect(() => {
    let cancelled = false;

    const fetchAll = async () => {
      try {
        const res = await api.get("/api/properties");
        if (cancelled) return;
        setProducts(toProductList(res.data));
        setError("");
      } catch (err) {
        console.error("Fetch error", err);
        if (!cancelled) {
          setError(
            "Could not load the catalog. The server may still be waking up - please try again.",
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }

      if (token) {
        try {
          const bRes = await api.get("/api/bookings/my-bookings", {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (!cancelled) setMyBookings(Array.isArray(bRes.data) ? bRes.data : []);
        } catch (err) {
          console.error("Bookings fetch error", err);
        }
      }
    };

    fetchAll();
    return () => {
      cancelled = true;
    };
  }, [token, reloadKey]);

  const retry = () => {
    setLoading(true);
    setError("");
    setReloadKey((k) => k + 1);
  };

  // Category + search filter, recalculated on every change (no stale state)
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (!matchesCategory(p, selectedCategory)) return false;
      if (!q) return true;
      return [p.title, p.description, p.location, p.category].some((v) =>
        String(v || "").toLowerCase().includes(q),
      );
    });
  }, [products, selectedCategory, searchQuery]);

  // How many items each filter chip has
  const counts = useMemo(() => {
    const result = {};
    CATEGORY_FILTERS.forEach((c) => {
      result[c.id] = products.filter((p) => matchesCategory(p, c.id)).length;
    });
    return result;
  }, [products]);

  const activeCategory =
    CATEGORY_FILTERS.find((c) => c.id === selectedCategory) || CATEGORY_FILTERS[0];

  const clearFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
  };

  const bg = darkMode ? "#121212" : "#FDFBF7";
  const textColor = darkMode ? "#F5F5F5" : "#111111";
  const subTextColor = darkMode ? "#AAAAAA" : "#666666";
  const cardBg = darkMode ? "#1E1E1E" : "#FFFFFF";
  const border = darkMode ? "#333333" : "#EAEAEA";

  if (loading)
    return (
      <div className="re-loading" style={{ color: textColor, backgroundColor: bg, flex: 1 }}>
        Loading catalog...
      </div>
    );

  return (
    <div className="re-page" style={{ backgroundColor: bg, color: textColor }}>
      {/* HERO SECTION */}
      <section className="re-hero">
        <h1>Furniture and Appliance Rental</h1>
        <p>Flexible monthly subscriptions for smart urban living.</p>
        <form
          className="re-search"
          onSubmit={(e) => {
            e.preventDefault();
            searchRef.current?.blur();
          }}
        >
          <input
            ref={searchRef}
            type="search"
            placeholder="Search products by title, category, city..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
      </section>

      {/* ACTIVE BOOKINGS PREVIEW */}
      {token && myBookings.length > 0 && (
        <div className="re-container" style={{ marginTop: "30px" }}>
          <div
            className="re-bookings-preview"
            style={{ background: cardBg, borderColor: border }}
          >
            <h3 style={{ margin: "0 0 14px 0", fontSize: "16px", fontWeight: "700" }}>
              Active Rental Subscriptions ({myBookings.length})
            </h3>
            <div className="re-bookings-scroll">
              {myBookings.map((b) => (
                <div
                  key={b._id}
                  style={{
                    background: darkMode ? "#2A2A2A" : "#FAFAFA",
                    border: `1px solid ${border}`,
                    padding: "12px",
                    borderRadius: "10px",
                  }}
                >
                  <h4 style={{ margin: "0 0 4px 0", fontSize: "13px", fontWeight: "600" }}>
                    {b.property?.title || "Rented Product"}
                  </h4>
                  <p style={{ margin: 0, fontSize: "12px", color: subTextColor }}>
                    Tenure: {b.selectedTenure || 6} Months (INR {b.property?.price}/mo)
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CATEGORY SELECTOR */}
      <section className="re-container re-section">
        <h2 className="re-h2">Filter Catalog</h2>
        <div className="re-chips">
          {CATEGORY_FILTERS.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                className={`re-chip${active ? " re-chip--active" : ""}`}
                onClick={() => setSelectedCategory(cat.id)}
                aria-pressed={active}
                style={{
                  background: active ? "#F2542D" : darkMode ? "#2A2A2A" : "#EEEEEE",
                  color: active ? "#FFFFFF" : textColor,
                }}
              >
                {cat.name}
                <span className="re-chip-count">{counts[cat.id] ?? 0}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* PRODUCTS DISPLAY GRID */}
      <section className="re-container re-section re-section--last">
        <div className="re-results-head">
          <h2>
            {selectedCategory === "all"
              ? "All Catalog Products"
              : `${activeCategory.name} Section`}
          </h2>
          <span style={{ fontSize: "13px", color: subTextColor }}>
            Found {filteredProducts.length} items
          </span>
        </div>

        <div className="re-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((p) => (
              <PropertyCard
                key={p._id}
                property={p}
                onSelectProduct={(item) => setSelectedProduct(item)}
                darkMode={darkMode}
              />
            ))
          ) : (
            <div
              className="re-state"
              style={{ color: subTextColor, background: cardBg, borderColor: border }}
            >
              {error ? (
                <>
                  <p>{error}</p>
                  <button type="button" onClick={retry}>Try again</button>
                </>
              ) : products.length === 0 ? (
                <p style={{ margin: 0 }}>No products are listed in the catalog yet.</p>
              ) : (
                <>
                  <p>No items found matching your search or filter.</p>
                  <button type="button" onClick={clearFilters}>Show all items</button>
                </>
              )}
            </div>
          )}
        </div>
      </section>

      {selectedProduct && (
        <ProductDetails
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          darkMode={darkMode}
        />
      )}
    </div>
  );
};

export default Home;
