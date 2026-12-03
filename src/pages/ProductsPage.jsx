import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import OtherProductsSection, { productsData } from '../components/OtherProductsSection';
import GlobalChoiceSection from '../components/GlobalChoiceSection';

export default function ProductsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      {/* Modern Page Banner with Deep Gradient & High Contrast */}
      <section className="page-banner">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span aria-current="page">Other Sustainable Products</span>
          </nav>

          <span className="page-badge-pill">
            ★ Sustainable Product Portfolio
          </span>

          <h1>
            Sustainable Infrastructure &amp; <span className="text-gradient">Energy-Efficient Solutions</span>
          </h1>

          <p>
            Explore our certified range of GLOBAL CHOICE BRAND Solar AC &amp; Heat Pump systems, Waterless Odourless Urinals, Stainless Steel Waste Couplings, Corrosion-Proof Roofing, Insulated PUF Panels, UPVC Gutters, ASA Tile Sheets, and WPC Doors.
          </p>

          {/* Quick Stats Grid */}
          <div className="banner-stats-grid">
            <div className="banner-stat-card">
              <span className="banner-stat-number">{productsData.length}</span>
              <span className="banner-stat-desc">Specialized Eco Products</span>
            </div>
            <div className="banner-stat-card">
              <span className="banner-stat-number">₹10,000</span>
              <span className="banner-stat-desc">Waterless Urinal (Incl. 18% GST)</span>
            </div>
            <div className="banner-stat-card">
              <span className="banner-stat-number">Rs 1,500</span>
              <span className="banner-stat-desc">Urinal Coupling (Incl. 18% GST)</span>
            </div>
            <div className="banner-stat-card">
              <span className="banner-stat-number">100%</span>
              <span className="banner-stat-desc">Zero Water Loss &amp; Lifetime Fit</span>
            </div>
          </div>

          {/* High Visibility Action Buttons (No Contact Information) */}
          <div className="page-banner-cta-group">
            <a href="#global-choice" className="btn btn-accent btn-lg">
              <span>⚡</span> GLOBAL CHOICE BRAND (Solar AC &amp; Heat Pump) ↓
            </a>
            <a href="#other-products" className="btn btn-outline-white btn-lg">
              <span>📦</span> Explore All {productsData.length} Products ↓
            </a>
          </div>
        </div>
      </section>

      {/* GLOBAL CHOICE BRAND — Dedicated Solar AC & Heat Pump Product Sections */}
      <GlobalChoiceSection />

      {/* Main Products Grid (without repeating the header, and without contact info) */}
      <OtherProductsSection showHeader={false} />
    </main>
  );
}
