import React, { useEffect, useState } from 'react';
import { BillboardCard } from './BillboardCard';
import { BillboardPublic } from '../../../types';

const FALLBACK_INVENTORY: BillboardPublic[] = [
  {
    spaceId: "AD-NY-001",
    locationName: "Times Square Spectacular LED",
    address: "Broadway & W 46th St, New York, NY 10036",
    dimensions: "14' x 48'",
    formatType: "Digital LED",
    monthlyPrice: 15000,
    status: "Rented",
    nextAvailableDate: "2026-09-01",
    promotions: "10% off for 6+ month contracts",
  },
  {
    spaceId: "AD-NY-002",
    locationName: "Central Park West Wall Mural",
    address: "8th Ave & W 72nd St, New York, NY 10023",
    dimensions: "30' x 40'",
    formatType: "Wall Mural",
    monthlyPrice: 8500,
    status: "Available",
    nextAvailableDate: "Immediately",
    promotions: "None",
  },
  {
    spaceId: "AD-LA-001",
    locationName: "Sunset Boulevard Digital Bulletins",
    address: "Sunset Blvd & La Cienega Blvd, Los Angeles, CA 90069",
    dimensions: "14' x 48'",
    formatType: "Digital LED",
    monthlyPrice: 9500,
    status: "Available",
    nextAvailableDate: "Immediately",
    promotions: "Get 1 week free for every 4 weeks booked",
  },
  {
    spaceId: "AD-LA-002",
    locationName: "LAX Highway Backlit Billboard",
    address: "Century Blvd & Aviation Blvd, Los Angeles, CA 90045",
    dimensions: "20' x 60'",
    formatType: "Backlit Billboard",
    monthlyPrice: 11000,
    status: "Rented",
    nextAvailableDate: "2026-07-15",
    promotions: "None",
  },
];

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001';

export const BillboardCatalog: React.FC = () => {
  const [inventory, setInventory] = useState<BillboardPublic[]>(FALLBACK_INVENTORY);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchInventory = async () => {
      try {
        const response = await fetch(`${BACKEND_URL}/api/inventory`);
        if (!response.ok) {
          throw new Error('Failed to fetch from backend.');
        }
        const data = await response.json();
        if (data && data.length > 0) {
          setInventory(data);
        }
      } catch (err) {
        console.warn('Backend inventory offline. Displaying client-side fallback catalog.', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchInventory();
  }, []);

  if (isLoading) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
        Loading properties inventory...
      </div>
    );
  }

  return (
    <div className="grid-container">
      {inventory.map((item) => (
        <BillboardCard key={item.spaceId} item={item} />
      ))}
    </div>
  );
};
export default BillboardCatalog;
