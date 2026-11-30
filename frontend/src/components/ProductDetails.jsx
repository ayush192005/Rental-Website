import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { getPlaceholderImage } from "../utils/placeholder";

const ProductDetails = ({ product, onClose, darkMode }) => {
  const [tenure, setTenure] = useState(6);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  if (!product) return null;

  const basePrice = product.price || 500;

  const calculateMonthlyRent = (months) => {
    if (months === 3) return Math.round(basePrice * 1.2);
    if (months === 12) return Math.round(basePrice * 0.85);
    return basePrice;
  };

  const currentMonthlyRent = calculateMonthlyRent(tenure);

  const bg = darkMode ? "#1E1E1E" : "#FFFFFF";
  const textColor = darkMode ? "#F5F5F5" : "#111111";
  const subTextColor = darkMode ? "#AAAAAA" : "#666666";
  const border = darkMode ? "#333333" : "#EEEEEE";

  const handleRent = async () => {
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please log in first.");
        return;
      }

      await api.post(
        "/api/bookings/book",
        {
          propertyId: product._id,
          selectedTenure: tenure,
          deliveryDate: new Date(),
          deliveryAddress: product.location || "User Home Address",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      onClose();

      navigate("/my-bookings", {
        state: { justBooked: product.title },
      });
    } catch (err) {
      const reason =
        err.response?.data?.error ||
        err.response?.data?.msg ||
        err.response?.data?.message;

      alert(reason ? `Failed to rent item: ${reason}` : "Failed to rent item.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0,0,0,0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div
        style={{
          background: bg,
          color: textColor,
          borderRadius: "24px",
          width: "90%",
          maxWidth: "850px",
          maxHeight: "90vh",
          overflowY: "auto",
          padding: "30px",
          position: "relative",
          boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "20px",
            right: "20px",
            border: "none",
            background: darkMode ? "#333" : "#F0F0F0",
            color: textColor,
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          X
        </button>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "30px",
          }}
        >
          {/* Product Image */}
          <div>
            <img
              src={product.image || getPlaceholderImage(product)}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = getPlaceholderImage(product);
              }}
              alt={product.title}
              style={{
                width: "100%",
                height: "320px",
                objectFit: "cover",
                borderRadius: "16px",
              }}
            />
          </div>

          {/* Product Information */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              {/* Category */}
              <span
                style={{
                  fontSize: "12px",
                  background: darkMode ? "#333" : "#F5F5F7",
                  padding: "4px 10px",
                  borderRadius: "12px",
                  fontWeight: "600",
                  color: subTextColor,
                }}
              >
                {product.category?.toUpperCase() || "CATALOG"}
              </span>

              {/* Title */}
              <h1
                style={{
                  fontSize: "24px",
                  fontWeight: "700",
                  margin: "12px 0 8px 0",
                  color: textColor,
                }}
              >
                {product.title}
              </h1>

              {/* Description */}
              <p
                style={{
                  fontSize: "14px",
                  color: subTextColor,
                  lineHeight: "1.5",
                }}
              >
                {product.description}
              </p>

              {/* Deposit and Location */}
              <div
                style={{
                  margin: "20px 0",
                  padding: "16px",
                  background: darkMode ? "#2A2A2A" : "#FAFAFA",
                  borderRadius: "12px",
                  display: "flex",
                  justifyContent: "space-around",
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
                    SECURITY DEPOSIT
                  </span>

                  <strong
                    style={{
                      fontSize: "16px",
                      color: textColor,
                    }}
                  >
                    INR {product.securityDeposit || 1000}
                  </strong>
                </div>

                <div
                  style={{
                    borderLeft: `1px solid ${border}`,
                  }}
                ></div>

                <div>
                  <span
                    style={{
                      fontSize: "11px",
                      color: subTextColor,
                      display: "block",
                    }}
                  >
                    LOCATION
                  </span>

                  <strong
                    style={{
                      fontSize: "16px",
                      color: textColor,
                    }}
                  >
                    {product.location || "Warehouse"}
                  </strong>
                </div>
              </div>

              {/* Rental Tenure Dropdown */}
              <label
                htmlFor="rental-tenure"
                style={{
                  fontSize: "13px",
                  fontWeight: "600",
                  color: textColor,
                  display: "block",
                  marginBottom: "8px",
                }}
              >
                Select Tenure (Months):
              </label>

           
<select
  id="rental-tenure"
  value={tenure}
  onChange={(e) => setTenure(Number(e.target.value))}
  style={{
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: `1px solid ${border}`,
    backgroundColor: darkMode ? "#2A2A2A" : "#FFFFFF",
    color: darkMode ? "#FFFFFF" : "#000000",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    outline: "none",
    colorScheme: darkMode ? "dark" : "light",
  }}
>
  <option value={3}>3 Months (+20%)</option>
  <option value={6}>6 Months (Standard)</option>
  <option value={12}>12 Months (15% Off)</option>
</select>

            </div>

            {/* Monthly Rent and Confirm Button */}
            <div
              style={{
                marginTop: "20px",
                background: darkMode ? "#2A2A2A" : "#111111",
                color: "#FFFFFF",
                padding: "16px 20px",
                borderRadius: "16px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: "12px",
                    color: "#AAAAAA",
                  }}
                >
                  Monthly Rent ({tenure} Months)
                </span>

                <div
                  style={{
                    fontSize: "22px",
                    fontWeight: "700",
                  }}
                >
                  INR {currentMonthlyRent}{" "}
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: "400",
                    }}
                  >
                    /mo
                  </span>
                </div>
              </div>

              <button
                onClick={handleRent}
                disabled={loading}
                style={{
                  background: "#F2542D",
                  color: "#FFFFFF",
                  padding: "12px 24px",
                  borderRadius: "24px",
                  border: "none",
                  fontWeight: "700",
                  cursor: loading ? "not-allowed" : "pointer",
                  opacity: loading ? 0.7 : 1,
                }}
              >
                {loading ? "Processing..." : "Confirm Rental"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
