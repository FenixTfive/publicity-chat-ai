import React from 'react';
import { Chatbot } from './features/chat/components/Chatbot';
import { BillboardCatalog } from './features/inventory/components/BillboardCatalog';

export const App: React.FC = () => {
  return (
    <div className="app-container">
      {/* Hero Header */}
      <header className="hero-section">
        <div className="hero-glow" />
        <span className="hero-badge">PHYSICAL ADVERTISING SPACES</span>
        <h1 className="hero-title">
          Connect Your Brand with the <span>Physical World</span>
        </h1>
        <p className="hero-subtitle">
          Discover high-impact billboard locations, spectacular digital displays, and local transit panels in top metropolitan centers. Ask our AI Assistant for recommendations!
        </p>
      </header>

      {/* Main Section displaying inventory */}
      <main className="main-content">
        <div className="section-header">
          <h2 className="section-title">Premium Spaces Catalog</h2>
          <p className="section-desc">
            Explore active listings across major advertising markets. Ask the chatbot in the bottom right to query live availabilities and discounts.
          </p>
        </div>

        {/* Modular showcase catalog */}
        <BillboardCatalog />
      </main>

      {/* Footer banner */}
      <footer>
        <p>&copy; {new Date().getFullYear()} AdSpace Prime Inc. All rights reserved.</p>
        <p style={{ fontSize: '0.75rem', marginTop: '0.5rem', opacity: 0.5 }}>
          All listings are properties of AdSpace Prime. Client identifiers and financial settlements are confidential.
        </p>
      </footer>

      {/* Floating Chat Bubble AI Assistant */}
      <Chatbot />
    </div>
  );
};

export default App;
