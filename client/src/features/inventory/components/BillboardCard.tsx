import React from 'react';
import { BillboardPublic } from '../../../types';

interface BillboardCardProps {
  item: BillboardPublic;
}

export const BillboardCard: React.FC<BillboardCardProps> = ({ item }) => {
  const handleQuery = () => {
    // Fire event to focus and load chat context for this space
    window.dispatchEvent(new CustomEvent('open-chat-with-id', { detail: item.spaceId }));
  };

  return (
    <article className="card">
      <div className="card-image-placeholder">
        <div className="card-glow" />
        <div style={{ zIndex: 1, textAlign: 'center' }}>
          <svg width="40" height="40" fill="var(--primary)" viewBox="0 0 24 24" style={{ opacity: 0.6, marginBottom: '0.5rem' }}>
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
          </svg>
          <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.1em' }}>{item.spaceId}</div>
        </div>
        <span className={`card-badge ${item.status === 'Available' ? 'badge-available' : 'badge-rented'}`}>
          {item.status}
        </span>
        <span className="card-format">{item.formatType}</span>
      </div>

      <div className="card-body">
        <h3 className="card-title">{item.locationName}</h3>
        <div className="card-address">
          <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24" style={{ opacity: 0.7 }}>
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
          </svg>
          {item.address}
        </div>

        <div className="card-specs">
          <div className="spec-item">
            <span className="spec-label">Dimensions</span>
            <span className="spec-value">{item.dimensions}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Next Open</span>
            <span className="spec-value">{item.nextAvailableDate}</span>
          </div>
        </div>

        {item.promotions && item.promotions !== 'None' && (
          <div style={{
            fontSize: '0.8rem', 
            background: 'rgba(99, 102, 241, 0.05)', 
            border: '1px solid rgba(99, 102, 241, 0.1)', 
            padding: '0.6rem', 
            borderRadius: '8px',
            color: '#a5b4fc',
            marginBottom: '1rem'
          }}>
            🎁 <strong>Promo:</strong> {item.promotions}
          </div>
        )}

        <div className="card-footer">
          <div className="card-price">
            <span className="price-label">Monthly Rate</span>
            <span className="price-amount">${item.monthlyPrice.toLocaleString()}</span>
          </div>
          <button className="card-btn" onClick={handleQuery}>
            Query Space
          </button>
        </div>
      </div>
    </article>
  );
};
