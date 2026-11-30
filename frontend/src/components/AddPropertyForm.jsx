
import { useState } from "react";
import api from "../services/api";

const AddPropertyForm = ({ isOpen, onClose, onPropertyAdded, darkMode }) => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("furniture");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [securityDeposit, setSecurityDeposit] = useState("");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      await api.post(
        "/api/properties/add",
        {
          title,
          description,
          price: Number(price),
          securityDeposit: Number(securityDeposit) || 1000,
          category,
          location,
          image,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Product listed successfully in catalog.");

      setTitle("");
      setCategory("furniture");
      setDescription("");
      setPrice("");
      setSecurityDeposit("");
      setLocation("");
      setImage("");

      if (onClose) onClose();
      if (onPropertyAdded) onPropertyAdded();

    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      alert("Failed to add product. Please ensure you are logged in.");
    } finally {
      setLoading(false);
    }
  };

  const bg = darkMode ? "#1E1E1E" : "#FFFFFF";
  const textColor = darkMode ? "#F5F5F5" : "#111111";
  const subTextColor = darkMode ? "#AAAAAA" : "#666666";
  const inputBg = darkMode ? "#2A2A2A" : "#FAFAFA";
  const border = darkMode ? "#333333" : "#EAEAEA";

  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    borderRadius: "8px",
    border: `1px solid ${border}`,
    background: inputBg,
    color: textColor,
    fontSize: "13px",
    boxSizing: "border-box",
    outline: "none",
    colorScheme: darkMode ? "dark" : "light",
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
          borderRadius: "20px",
          padding: "28px",
          width: "100%",
          maxWidth: "440px",
          maxHeight: "90vh",
          overflowY: "auto",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
          border: `1px solid ${border}`,
          position: "relative",
        }}
      >
        <button
          type="button"
          onClick={onClose}
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            border: "none",
            background: darkMode ? "#333" : "#F0F0F0",
            color: textColor,
            borderRadius: "50%",
            width: "28px",
            height: "28px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          X
        </button>

        <h3
          style={{
            margin: "0 0 6px 0",
            fontSize: "18px",
            fontWeight: "700",
          }}
        >
          List Product for Rent
        </h3>

        <p
          style={{
            margin: "0 0 16px 0",
            fontSize: "12px",
            color: subTextColor,
          }}
        >
          Add item details to make it available in the catalog.
        </p>

        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <input
            placeholder="Product Title (e.g. Queen Size Wooden Bed)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={inputStyle}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={inputStyle}
          >
            <option value="furniture">Furniture</option>
            <option value="appliance">Appliance</option>
            <option value="bed">Beds</option>
            <option value="sofa">Sofas</option>
            <option value="table">Tables</option>
            <option value="fridge">Fridges</option>
            <option value="washing machine">Washing Machines</option>
            <option value="tv">Smart TVs</option>
          </select>

          <div style={{ display: "flex", gap: "10px" }}>
            <input
              placeholder="Monthly Rent (₹)"
              type="number"
              min="1"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
              style={inputStyle}
            />

            <input
              placeholder="Deposit (₹)"
              type="number"
              min="0"
              value={securityDeposit}
              onChange={(e) => setSecurityDeposit(e.target.value)}
              required
              style={inputStyle}
            />
          </div>

          <input
            placeholder="City / Location (e.g. Mumbai)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
            style={inputStyle}
          />

          <input
            placeholder="Image URL (Unsplash Link)"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            style={inputStyle}
          />

          <textarea
            placeholder="Product Description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            style={{
              ...inputStyle,
              height: "60px",
              resize: "none",
            }}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "12px",
              background: "#F2542D",
              color: "#FFFFFF",
              border: "none",
              borderRadius: "8px",
              fontWeight: "600",
              fontSize: "14px",
              cursor: loading ? "not-allowed" : "pointer",
              marginTop: "6px",
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? "Publishing..." : "Publish Product"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddPropertyForm;
