import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import api from "../services/api";

// Same pricing rules used in ProductDetails (3 mo = +20%, 12 mo = 15% off)
const getMonthlyRent = (basePrice = 0, months = 6) => {
  if (months === 3) return Math.round(basePrice * 1.2);
  if (months === 12) return Math.round(basePrice * 0.85);
  return basePrice;
};

const MyBookings = ({ darkMode = false }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  // Product name sent from ProductDetails right after a successful booking
  const [justBooked] = useState(() => location.state?.justBooked || null);

  // Clear router state so the success banner doesn't reappear on refresh
  useEffect(() => {
    if (location.state?.justBooked) {
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location, navigate]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await api.get("/api/bookings/my-bookings", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const sorted = [...res.data].sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
        );
        setBookings(sorted);
      } catch (err) {
        console.error("Failed to fetch bookings", err);
        setError("Could not load your bookings. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const bg = darkMode ? "#121212" : "#FDFBF7";
  const cardBg = darkMode ? "#1E1E1E" : "#FFFFFF";
  const textColor = darkMode ? "#F5F5F5" : "#111111";
  const subTextColor = darkMode ? "#AAAAAA" : "#666666";
  const border = darkMode ? "#333333" : "#EAEAEA";

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "100px", color: textColor }}>
        Loading your bookings...
      </div>
    );
  }

  return (
    <div
      style={{
        backgroundColor: bg,
        minHeight: "100vh",
        fontFamily: "'Inter', sans-serif",
        color: textColor,
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "40px 20px 60px 20px",
        }}
      >
        {justBooked && (
          <div
            style={{
              background: darkMode ? "#12301F" : "#E8F8EE",
              border: "1px solid #2E9E5B",
              color: darkMode ? "#7BE0A3" : "#1B7A43",
              padding: "14px 18px",
              borderRadius: "12px",
              marginBottom: "24px",
              fontSize: "14px",
              fontWeight: "600",
            }}
          >
            Booking confirmed! "{justBooked}" has been added to your bookings.
          </div>
        )}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <h2 style={{ fontSize: "24px", fontWeight: "800", margin: 0 }}>
            My Bookings
          </h2>
          <span style={{ fontSize: "13px", color: subTextColor }}>
            {bookings.length} {bookings.length === 1 ? "rental" : "rentals"}
          </span>
        </div>

        {error && (
          <div
            style={{
              padding: "16px",
              borderRadius: "12px",
              border: "1px solid #D64545",
              color: "#D64545",
              marginBottom: "20px",
              fontSize: "14px",
            }}
          >
            {error}
          </div>
        )}

        {!error && bookings.length === 0 ? (
          <div
            style={{
              padding: "60px 20px",
              textAlign: "center",
              background: cardBg,
              border: `1px solid ${border}`,
              borderRadius: "16px",
            }}
          >
            <p style={{ color: subTextColor, marginBottom: "16px" }}>
              You haven't booked anything yet.
            </p>
            <Link
              to="/"
              style={{
                background: "#F2542D",
                color: "#FFF",
                padding: "10px 22px",
                borderRadius: "20px",
                textDecoration: "none",
                fontWeight: "600",
                fontSize: "13px",
              }}
            >
              Browse Catalog
            </Link>
          </div>
        ) : (
          <div
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            {bookings.map((b, index) => {
              const p = b.property || {};
              const tenure = b.selectedTenure || 6;
              const isNew = justBooked && index === 0;
              return (
                <div
                  key={b._id}
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "18px",
                    background: cardBg,
                    border: isNew ? "2px solid #F2542D" : `1px solid ${border}`,
                    borderRadius: "16px",
                    padding: "16px",
                  }}
                >
                  <img
                    src={
                      p.image ||
                      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300"
                    }
                    alt={p.title || "Rented product"}
                    style={{
                      width: "140px",
                      height: "110px",
                      objectFit: "cover",
                      borderRadius: "12px",
                    }}
                  />
                  <div style={{ flex: 1, minWidth: "220px" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: "10px",
                        alignItems: "flex-start",
                      }}
                    >
                      <div>
                        <span
                          style={{
                            fontSize: "11px",
                            background: darkMode ? "#333" : "#F5F5F7",
                            padding: "3px 10px",
                            borderRadius: "12px",
                            fontWeight: "600",
                            color: subTextColor,
                          }}
                        >
                          {(p.category || "catalog").toUpperCase()}
                        </span>
                        {isNew && (
                          <span
                            style={{
                              marginLeft: "8px",
                              fontSize: "11px",
                              background: "#F2542D",
                              color: "#FFF",
                              padding: "3px 10px",
                              borderRadius: "12px",
                              fontWeight: "700",
                            }}
                          >
                            NEW
                          </span>
                        )}
                        <h3
                          style={{
                            margin: "10px 0 4px 0",
                            fontSize: "17px",
                            fontWeight: "700",
                          }}
                        >
                          {p.title || "Product Unavailable"}
                        </h3>
                        <p
                          style={{
                            margin: 0,
                            fontSize: "13px",
                            color: subTextColor,
                          }}
                        >
                           {p.location || "N/A"}
                        </p>
                      </div>
                      <span
                        style={{
                          color: "#2E9E5B",
                          fontWeight: "700",
                          fontSize: "12px",
                          textTransform: "capitalize",
                          whiteSpace: "nowrap",
                        }}
                      >
                        ● {b.status || "active"}
                      </span>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "24px",
                        marginTop: "14px",
                        paddingTop: "12px",
                        borderTop: `1px solid ${border}`,
                      }}
                    >
                      <div>
                        <span
                          style={{
                            fontSize: "11px",
                            color: subTextColor,
                            display: "block",
                          }}
                        >
                          TENURE
                        </span>
                        <strong style={{ fontSize: "14px" }}>
                          {tenure} Months
                        </strong>
                      </div>
                      <div>
                        <span
                          style={{
                            fontSize: "11px",
                            color: subTextColor,
                            display: "block",
                          }}
                        >
                          MONTHLY RENT
                        </span>
                        <strong style={{ fontSize: "14px" }}>
                          INR {getMonthlyRent(p.price, tenure)}
                        </strong>
                      </div>
                      <div>
                        <span
                          style={{
                            fontSize: "11px",
                            color: subTextColor,
                            display: "block",
                          }}
                        >
                          SECURITY DEPOSIT
                        </span>
                        <strong style={{ fontSize: "14px" }}>
                          INR {p.securityDeposit ?? 0}
                        </strong>
                      </div>
                      <div>
                        <span
                          style={{
                            fontSize: "11px",
                            color: subTextColor,
                            display: "block",
                          }}
                        >
                          BOOKED ON
                        </span>
                        <strong style={{ fontSize: "14px" }}>
                          {b.createdAt
                            ? new Date(b.createdAt).toLocaleDateString(
                                "en-IN",
                                {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                },
                              )
                            : "-"}
                        </strong>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
