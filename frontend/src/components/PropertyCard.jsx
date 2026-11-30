
import { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';
import { getPlaceholderImage } from '../utils/placeholder';

const PropertyCard = ({ property = {}, onSelectProduct, darkMode }) => {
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

  const [tenure, setTenure] = useState(6);
  const navigate = useNavigate();

  // Dynamic theme colors
  const bg = darkMode ? '#1E1E1E' : '#FFFFFF';
  const textColor = darkMode ? '#FFFFFF' : '#111111';
  const subTextColor = darkMode ? '#AAAAAA' : '#666666';
  const border = darkMode ? '#333333' : '#E0E0E0';
  const inputBg = darkMode ? '#2A2A2A' : '#FFFFFF';

  // Calculate monthly rent
  const basePrice = Number(price) || 500;

  const calculateMonthlyRent = () => {
    if (tenure === 3) return Math.round(basePrice * 1.2);
    if (tenure === 12) return Math.round(basePrice * 0.85);
    return basePrice;
  };

  const currentMonthlyRent = calculateMonthlyRent();

  // Handle quick rent
  const handleQuickRent = async (e) => {
    e.stopPropagation();

    try {
      const token = localStorage.getItem('token');

      if (!token) {
        alert('Please login first!');
        navigate('/login');
        return;
      }

      await api.post(
        '/api/bookings/book',
        {
          propertyId: _id,
          selectedTenure: tenure,
          deliveryDate: new Date(),
          deliveryAddress: location || 'User Address',
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      navigate('/my-bookings', {
        state: { justBooked: title },
      });
    } catch (error) {
      console.error('Rental error:', error);

      alert(
        error.response?.data?.message ||
        error.response?.data?.msg ||
        error.response?.data?.error ||
        'Failed to complete rental.'
      );
    }
  };

  return (
    <div
      onClick={() => onSelectProduct?.(property)}
      style={{
        border: `1px solid ${border}`,
        padding: '16px',
        borderRadius: '12px',
        width: '260px',
        backgroundColor: bg,
        color: textColor,
        boxShadow: darkMode
          ? '0 2px 8px rgba(0,0,0,0.3)'
          : '0 2px 8px rgba(0,0,0,0.1)',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Image */}
      <div
        style={{
          width: '100%',
          height: '140px',
          borderRadius: '8px',
          overflow: 'hidden',
          marginBottom: '12px',
        }}
      >
        <img
          src={image || getPlaceholderImage(property)}
          alt={title || 'Property'}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = getPlaceholderImage(property);
          }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Category */}
      {category && (
        <div>
          <span
            style={{
              background: darkMode ? '#333333' : '#F5F5F7',
              padding: '2px 8px',
              borderRadius: '4px',
              fontSize: '11px',
              color: subTextColor,
              display: 'inline-block',
              marginBottom: '8px',
            }}
          >
            {category}
          </span>
        </div>
      )}

      {/* Title */}
      <h3
        style={{
          margin: '4px 0',
          fontSize: '15px',
          fontWeight: '600',
          color: textColor,
        }}
      >
        {title || 'Untitled Property'}
      </h3>

      {/* Location / Description */}
      <p
        style={{
          fontSize: '12px',
          color: subTextColor,
          margin: '4px 0',
        }}
      >
        {location || description || 'Location not specified'}
      </p>

      {/* Monthly rent */}
      <p
        style={{
          fontSize: '15px',
          fontWeight: '700',
          color: textColor,
          margin: '8px 0 2px',
        }}
      >
        ₹{currentMonthlyRent} / mo
      </p>

      {/* Security deposit */}
      {securityDeposit != null && (
        <p
          style={{
            fontSize: '11px',
            color: subTextColor,
            margin: '0 0 12px',
          }}
        >
          ₹{securityDeposit} security deposit
        </p>
      )}

      {/* Tenure dropdown */}
      <div style={{ marginBottom: '12px' }}>
        <label
          style={{
            fontSize: '11px',
            color: textColor,
            display: 'block',
            marginBottom: '4px',
          }}
        >
          Select Tenure (Months):
        </label>

        <select
          value={tenure}
          onChange={(e) => setTenure(Number(e.target.value))}
          onClick={(e) => e.stopPropagation()}
          style={{
            width: '100%',
            padding: '8px',
            borderRadius: '6px',
            border: `1px solid ${border}`,
            fontSize: '12px',
            backgroundColor: inputBg,
            color: textColor,
            cursor: 'pointer',
          }}
        >
          <option value={3}>3 Months (+20%)</option>
          <option value={6}>6 Months (Standard)</option>
          <option value={12}>12 Months (15% OFF)</option>
        </select>
      </div>

      {/* Rent Now */}
      <button
        onClick={handleQuickRent}
        style={{
          width: '100%',
          padding: '10px',
          backgroundColor: darkMode ? '#FFFFFF' : '#111111',
          color: darkMode ? '#111111' : '#FFFFFF',
          border: 'none',
          borderRadius: '6px',
          fontSize: '13px',
          fontWeight: '600',
          cursor: 'pointer',
          marginTop: 'auto',
        }}
      >
        Rent Now
      </button>
    </div>
  );
};

export default PropertyCard;
