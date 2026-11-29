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

  if (isOpen === false) return null;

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
        { headers: { Authorization: `Bearer ${token}` } },
      );
      alert("Product listed successfully in catalog.");
      setTitle("");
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

  return (
    <div
      className="re-overlay"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <div
        className="re-modal re-modal--narrow"
        style={{
          background: bg,
          color: textColor,
          border: `1px solid ${border}`,
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="re-modal-close"
          style={{
            background: darkMode ? "#333" : "#F0F0F0",
            color: textColor,
          }}
        >
          X
        </button>

        <h3
          style={{ margin: "0 0 6px 0", fontSize: "18px", fontWeight: "700" }}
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
          style={{ display: "flex", flexDirection: "column", gap: "10px" }}
        >
          <input
            placeholder="Product Title (e.g. Queen Size Wooden Bed)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: "8px",
              border: `1px solid ${border}`,
              background: inputBg,
              color: textColor,
              fontSize: "13px",
              boxSizing: "border-box",
            }}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: "8px",
              border: `1px solid ${border}`,
              background: inputBg,
              color: textColor,
              fontSize: "13px",
              boxSizing: "border-box",
            }}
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

          <div className="re-field-row">
            <input
              placeholder="Monthly Rent (₹)"
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ddd",
              }}
            />
            <input
              placeholder="Deposit (₹)"
              type="number"
              value={securityDeposit}
              onChange={(e) => setSecurityDeposit(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "8px",
                borderRadius: "8px",
                border: "1px solid #DDD",
                fontSize: "13px",
              }}
            />
          </div>

          <input
            placeholder="City / Location (e.g. Mumbai)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: "8px",
              border: `1px solid ${border}`,
              background: inputBg,
              color: textColor,
              fontSize: "13px",
              boxSizing: "border-box",
            }}
          />

          <input
            placeholder="Image URL (Unsplash Link)"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: "8px",
              border: `1px solid ${border}`,
              background: inputBg,
              color: textColor,
              fontSize: "13px",
              boxSizing: "border-box",
            }}
          />

          <textarea
            placeholder="Product Description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: "8px",
              border: `1px solid ${border}`,
              background: inputBg,
              color: textColor,
              fontSize: "13px",
              height: "60px",
              resize: "none",
              boxSizing: "border-box",
            }}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "12px",
              background: "#F2542D",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontWeight: "600",
              fontSize: "14px",
              cursor: "pointer",
              marginTop: "6px",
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
