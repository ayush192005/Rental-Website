import { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';
import { getPlaceholderImage } from '../utils/placeholder';

const PropertyCard = ({ property = {}, onSelectProduct }) => {
  // Destructure properties safely
  const {
    _id,
    image,
    title,
    category,
    location,
    price,
    securityDeposit,
    description,
  } = property;

  // Declare state and constants
  const [tenure, setTenure] = useState(6);
  const navigate = useNavigate();
  const textColor = '#111';

  // Calculate price based on tenure
  const basePrice = price || 500;
  const calculateMonthlyRent = () => {
    if (tenure === 3) return Math.round(basePrice * 1.2);   // +20% for 3 months
    if (tenure === 12) return Math.round(basePrice * 0.85); // 15% discount for 12 months
    return basePrice;                                       // 6 months = base price
  };

  const currentMonthlyRent = calculateMonthlyRent();

  // Handle the rent action
  const handleQuickRent = async (e) => {
    e.stopPropagation();
    try {
      const token = localStorage.getItem('token');
      if (!token) return alert('Please login first!');

     await api.post(
  '/api/bookings/book',
  {
    propertyId: _id,
    selectedTenure: tenure,
    deliveryDate: new Date(),
    deliveryAddress: location || 'User Address',
  },
  { headers: { Authorization: `Bearer ${token}` } }
);

      // Redirect straight to the My Bookings page after a successful booking
      navigate('/my-bookings', { state: { justBooked: title } });
    } catch (error) {
      console.error('Rental error:', error);
      alert(error.response?.data?.message || error.response?.data?.msg || error.response?.data?.error || 'Failed to complete rental.');
    }
  };

  return (
    <div
      onClick={() => onSelectProduct && onSelectProduct(property)}
      className="re-card"
    >
      {/* Image */}
      <div className="re-card-img">
        <img
          src={image || getPlaceholderImage(property)}
          alt={title || 'Property'}
          loading="lazy"
          onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = getPlaceholderImage(property); }}
        />
      </div>

      {/* Category Tag */}
      {category && (
        <div>
          <span
            style={{
              background: '#F5F5F7',
              padding: '2px 8px',
              borderRadius: '4px',
              fontSize: '11px',
              color: '#555',
              display: 'inline-block',
              marginBottom: '8px',
            }}
          >
            {category}
          </span>
        </div>
      )}

      {/* Title & Description/Location */}
      <h3 style={{ margin: '4px 0', fontSize: '15px', fontWeight: '600', color: textColor }}>
        {title}
      </h3>
      <p style={{ fontSize: '12px', color: '#666', margin: '4px 0' }}>
        {location || description}
      </p>

      {/* Dynamic Price & Deposit */}
      <p style={{ fontSize: '15px', fontWeight: '700', color: '#111', margin: '8px 0 2px 0' }}>
        ₹{currentMonthlyRent} / mo
      </p>
      {securityDeposit && (
        <p style={{ fontSize: '11px', color: '#777', margin: '0 0 12px 0' }}>
          ₹{securityDeposit} security deposit
        </p>
      )}

      {/* Tenure Dropdown */}
      <div style={{ marginBottom: '12px' }}>
        <label style={{ fontSize: '11px', color: '#555', display: 'block', marginBottom: '4px' }}>
          Select Tenure (Months):
        </label>
        <select
          value={tenure}
          onChange={(e) => setTenure(Number(e.target.value))}
          onClick={(e) => e.stopPropagation()} // Prevent card click when choosing options
        >
          <option value={3}>3 Months (+20%)</option>
          <option value={6}>6 Months (Standard)</option>
          <option value={12}>12 Months (15% OFF)</option>
        </select>
      </div>

      {/* Book Button */}
      <button
        onClick={handleQuickRent}
        className="re-card-btn"
      >
        Rent Now
      </button>
    </div>
  );
};

export default PropertyCard;