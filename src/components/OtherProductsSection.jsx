import React, { useState } from 'react';

export const productsData = [
  {
    id: 'mollisaqua-water-conditioner',
    name: 'MOLLISAQUA® Water Softener / Conditioner',
    tagline: 'Physical Catalytic Whole-Property Hard Water Softener & Conditioner',
    category: 'Water Conditioning',
    categoryIcon: '💧',
    status: 'AVAILABLE',
    icon: '💧',
    themeColor: '#0284c7',
    badgeText: 'Flagship System',
    price: 'Custom Sized (1/2" to 8"+)',
    image: '/assets/images/mollisaqua-product-units.jpg',
    gallery: [
      '/assets/images/mollisaqua-product-units.jpg',
    ],
    quickSpecs: ['Zero Salt / Resin', 'Hydrodynamic Power', '25+ Yrs Lifespan', 'SS Construction'],
    featuredBenefits: [
      {
        type: 'maintenance',
        tag: 'LIFETIME ASSURANCE',
        title: 'NO MAINTENANCE FOR LIFE TIME',
        desc: 'Zero salt refills, zero resin replacement, zero filter cartridges, and zero regular service calls. Permanent fit-and-forget catalytic alloy core.',
      },
      {
        type: 'waterloss',
        tag: '100% CONSERVATION',
        title: 'ZERO WATER LOSS',
        desc: '100% water throughput conserved with 0% drain water, zero backwash cycles, and zero rejected wastewater. 100% eco-friendly.',
      },
    ],
    description:
      'Next-generation catalytic water softener & conditioner physically neutralizing hard water calcium and magnesium scaling without salt, power, or chemicals. Protects plumbing lines, fixtures, geysers, boilers, and borewells across homes, societies, factories, and farms.',
    highlights: [
      'NO MAINTENANCE FOR LIFE TIME: Zero salt bags, chemicals, or servicing for 25+ years',
      'ZERO WATER LOSS: No backwash line, zero drainage waste, 100% volume preserved',
      'Prevents and gradually descales existing limescale deposits in pipes and fixtures',
      'Retains vital healthy minerals (Calcium & Magnesium) in non-adherent Aragonite form',
      'Engineered in Ahmedabad for Gujarat hard water conditions with heavy-duty SS casing',
      'Direct factory sizing from 1/2" up to 8"+ pipelines',
    ],
    idealFor: 'Flats, Bungalows, Residential Societies, Commercial Complexes, Factories & Agriculture',
  },
  {
    id: 'waterless-urinal',
    name: 'Waterless Odourless Urinal',
    tagline: '100% Zero-Water Flush Ceramic Eco-Sanitation Urinal',
    category: 'Waterless Sanitation',
    categoryIcon: '🚻',
    status: 'AVAILABLE',
    icon: '🚻',
    themeColor: '#0284c7',
    badgeText: 'Complete Ceramic Fixture',
    price: '₹ 10,000 / Piece (Incl. 18% GST)',
    image: '/assets/images/waterless-urinal-ceramic.jpg',
    gallery: [
      '/assets/images/waterless-urinal-ceramic.jpg',
      '/assets/images/waterless-urinal-front.jpg',
      '/assets/images/waterless-urinal-top-view.jpg',
    ],
    quickSpecs: ['Zero Flush Water', 'Complete Odour Lock', '₹ 10,000 / Piece (Incl. 18% GST)', 'Ceramic Vitreous China'],
    featuredBenefits: [
      {
        type: 'maintenance',
        tag: 'LIFETIME ASSURANCE',
        title: 'NO MAINTENANCE FOR LIFE TIME',
        desc: 'Zero mechanical flush valves, zero electronic sensors to service, and zero moving failure points. Clean vitreous ceramic with permanent passive durability.',
      },
      {
        type: 'waterloss',
        tag: '100% CONSERVATION',
        title: 'ZERO WATER LOSS',
        desc: 'Operates with 100% zero flush water. Saves ~50,000 to 1,00,000 litres of fresh potable water per urinal fixture every single year.',
      },
    ],
    description:
      'Engineered waterless and odourless ceramic urinal that operates with 100% zero water flush. Features built-in odour-trap coupling and anti-bacterial hygiene barrier. Ideal for commercial complexes, malls, offices, factories, hospitals, and educational institutions.',
    highlights: [
      'Direct manufacturer price of ₹ 10,000 / piece (including 18% GST)',
      'NO MAINTENANCE FOR LIFE TIME: Zero mechanical flush valves or sensors to service',
      'ZERO WATER LOSS: Saves ~50,000 to 1,00,000 litres of fresh water per urinal every year',
      'Specialized mechanical odour-barrier prevents foul drain gases completely',
      'Zero flush valves, zero sensors, zero leaks, and zero electric pump costs',
      'High-grade stain-resistant ceramic vitreous china with anti-splash contour',
    ],
    idealFor: 'Offices, IT Parks, Malls, Universities, Factories, Hospitals & Public Restrooms',
  },
  {
    id: 'waterless-urinal-coupling',
    name: 'Waterless Urinal Waste Coupling',
    tagline: 'Universal Odour-Proof Retrofit Stainless Steel Waste Coupling',
    category: 'Waterless Sanitation',
    categoryIcon: '🔩',
    status: 'AVAILABLE',
    icon: '🔩',
    themeColor: '#0369a1',
    badgeText: 'Universal Retrofit',
    price: 'Rs 1500 including GST 18%',
    image: '/assets/images/waterless-urinal-waste-coupling.jpg',
    gallery: [
      '/assets/images/waterless-urinal-waste-coupling.jpg',
      '/assets/images/waterless-urinal-coupling-group.jpg',
    ],
    quickSpecs: ['Rs 1,500 (Incl. 18% GST)', 'Stainless Steel', 'One-Way Odour Trap', 'Silicone Seal Gasket', 'www.waterfreeurinal.in'],
    featuredBenefits: [
      {
        type: 'maintenance',
        tag: 'LIFETIME DURABILITY',
        title: 'NO MAINTENANCE FOR LIFE TIME',
        desc: 'Heavy-duty stainless steel build with permanent mechanical silicone odour trap. No cartridge replacements, zero chemical refills, and zero ongoing maintenance.',
      },
      {
        type: 'waterloss',
        tag: '100% CONSERVATION',
        title: 'ZERO WATER LOSS',
        desc: 'Converts any conventional flushing urinal into a 100% zero-water fixture. Saves 50,000 to 1,00,000 litres of clean potable water per urinal bowl annually.',
      },
    ],
    description:
      'Universal high-grade stainless steel waste coupling engineered with a one-way mechanical odour-seal membrane. Converts ANY conventional flushing urinal into a 100% waterless, odourless unit without breaking tiles or changing existing plumbing lines.',
    highlights: [
      'Direct Manufacturer Rate: Rs 1500 including GST 18%',
      'NO MAINTENANCE FOR LIFE TIME: Lifetime durability with mechanical silicone odour seal',
      'ZERO WATER LOSS: 100% water saving, cuts 50,000 to 1,00,000 litres water waste per bowl/yr',
      'Universal retrofit: Fits all standard commercial & residential urinal bowls',
      'Advanced one-way odour barrier locks sewer gas, smell, and drain insects',
      'Heavy-duty stainless steel body with solid brass lock-nut & red silicone gasket',
      'Top perforated dome strainer stops cigarette butts, chewing gum & pipe debris',
      'Official product engraved with www.waterfreeurinal.in for verified authenticity',
    ],
    idealFor: 'Commercial Buildings, Hotels, Existing Restroom Retrofits, Plumbers & Contractors',
  },
  {
    id: 'heat-pump',
    name: 'Heat Pump — GLOBAL CHOICE BRAND',
    tagline: 'UP TO 70% LESS POWER CONSUMPTION • Energy-Saving Thermodynamic Water Heating',
    category: 'HVAC & Heating',
    categoryIcon: '♨️',
    status: 'AVAILABLE',
    hideContact: true,
    icon: '♨️',
    themeColor: '#0284c7',
    badgeText: 'UP TO 70% LESS POWER',
    brandLabel: 'GLOBAL CHOICE BRAND',
    image: '/assets/images/global-choice-heat-pump.jpg',
    gallery: [
      '/assets/images/global-choice-heat-pump.jpg',
    ],
    quickSpecs: ['UP TO 70% LESS POWER CONSUMPTION', '12 Yrs Compressor Warranty', '5 Yrs PCB Warranty', '3 Power Options'],
    operatingOptions: [
      { title: 'Inverter + Battery', desc: 'Operates using an inverter and battery.' },
      { title: 'Direct Electricity', desc: 'Operates using a regular electricity connection.' },
      { title: 'Solar Power', desc: 'Operates using solar energy.' },
    ],
    warranties: [
      { years: '12 YEARS WARRANTY', part: 'Compressor' },
      { years: '5 YEARS WARRANTY', part: 'PCB (Printed Circuit Board)' },
    ],
    description:
      'GLOBAL CHOICE BRAND energy-saving thermodynamic air-to-water Heat Pump extracts ambient thermal energy for efficient water heating—engineered for UP TO 70% LESS POWER CONSUMPTION compared to conventional electric water heaters.',
    highlights: [
      'Energy Saving: Engineered for UP TO 70% LESS POWER CONSUMPTION',
      'Three Operating Options: Inverter + Battery, Direct Electricity, and Solar Power',
      '12 YEARS WARRANTY – Compressor for durable long-term operation',
      '5 YEARS WARRANTY – PCB (Printed Circuit Board) for smart control protection',
      'Insulated thermal tank and precision thermodynamic heat exchange',
    ],
    idealFor: 'Homes, Bungalows, Villas, Apartments, Hotels & Energy-Conscious Properties',
  },
  {
    id: 'nc-roof',
    name: 'NC Roof (No Corrosion Roof)',
    tagline: '100% Anti-Corrosive Industrial & Coastal Roofing',
    category: 'Roofing & Drainage',
    categoryIcon: '🛡️',
    status: 'AVAILABLE',
    icon: '🛡️',
    themeColor: '#059669',
    badgeText: 'Rust-Proof Lifetime',
    price: 'Factory Sizing / Supply',
    quickSpecs: ['Acid & Fume Proof', 'Coastal Salt Proof', 'Heavy Structural Load'],
    description:
      'Engineered non-metallic anti-corrosion roofing sheets manufactured specifically for highly corrosive, chemical fume-heavy, acid-rich, and coastal salt-spray environments where metal sheets rust within years.',
    highlights: [
      '100% corrosion-proof and rust-free lifetime performance',
      'Resistant to acid vapors, alkali fumes, salt spray & industrial smog',
      'High impact resistance and exceptional load-bearing strength',
      'Superior thermal insulation keeping factory sheds cooler in summer',
      'No peeling, zero rust staining, and no paint repainting required',
    ],
    idealFor: 'Chemical Plants, Dyeing Units, Electroplating, Coastal Sheds & Warehouses',
  },
  {
    id: 'puf-panel-roof',
    name: 'PUF Panel Roof',
    tagline: 'Sandwich Polyurethane Foam Insulated Roofing Panels',
    category: 'PUF Panels',
    categoryIcon: '🏗️',
    status: 'AVAILABLE',
    icon: '🏗️',
    themeColor: '#2563eb',
    badgeText: 'Thermal Shield',
    price: 'Customized Sq Ft Pricing',
    quickSpecs: ['5-8°C Cooler Sheds', 'Rain Noise Dampening', 'Modular Pre-Painted'],
    description:
      'High-performance sandwich polyurethane foam (PUF) insulated roof panels designed to provide unmatched thermal comfort, sound dampening, and massive reduction in air-conditioning loads.',
    highlights: [
      'Cuts indoor shed temperature by 5°C to 8°C during peak summer',
      'Huge reductions in industrial cooling and HVAC power bills',
      'Dampens deafening monsoon rain noise inside factories and homes',
      'Rigid pre-painted steel exterior with flame-retardant high-density PUF core',
      'Rapid prefabricated modular installation with watertight overlaps',
    ],
    idealFor: 'Factory Sheds, Cold Storages, Food Processing, Bungalows & Prefab Buildings',
  },
  {
    id: 'puf-panel-wall',
    name: 'PUF Panel Wall',
    tagline: 'Insulated Sandwich Wall Cladding & Partition Panels',
    category: 'PUF Panels',
    categoryIcon: '🧱',
    status: 'AVAILABLE',
    icon: '🧱',
    themeColor: '#7c3aed',
    badgeText: 'Cold Chain & Clean Rooms',
    price: '40mm - 150mm Thickness',
    quickSpecs: ['Tongue & Groove', 'Food-Grade Finish', '40mm - 150mm Thickness'],
    description:
      'Factory-engineered PUF core insulated wall panels providing an airtight, temperature-controlled, hygienic wall envelope for clean rooms, cold storages, commercial sheds, and modern partitions.',
    highlights: [
      'High thermal resistance (R-value) for strict temperature control',
      'Precision tongue-and-groove joint profile preventing thermal leakage',
      'Smooth, dust-free, non-toxic food-grade surfaces easy to sanitize',
      'Lightweight yet high structural flexural strength for large spans',
      'Available in customized thicknesses from 40mm up to 150mm',
    ],
    idealFor: 'Cold Storages, Pharma Clean Rooms, Ripening Chambers & Prefab Shelters',
  },
  {
    id: 'upvc-roof-gutter',
    name: 'UPVC Roof Gutter',
    tagline: 'Heavy-Duty UV-Stabilized Rainwater Harvesting Drainage',
    category: 'Roofing & Drainage',
    categoryIcon: '🌧️',
    status: 'AVAILABLE',
    icon: '🌧️',
    themeColor: '#0891b2',
    badgeText: 'Rainwater Drainage',
    price: 'Per Running Meter',
    quickSpecs: ['UV-Protected UPVC', 'Leak-Proof Rubber Seals', 'Anti-Clog Smooth Flow'],
    description:
      'Durable, UV-stabilized UPVC rainwater harvesting drainage gutters engineered for leak-free rainwater collection, channelization, and building foundation protection without rust or corrosion.',
    highlights: [
      '100% rust-proof, rot-proof, and chemical-resistant UPVC construction',
      'High flow hydraulic capacity with leak-proof rubber seal fittings',
      'UV-stabilized formula prevents embrittlement and cracking under hot sun',
      'Smooth interior prevents moss, dirt, and dry leaf clogs',
      'Ideal partner for ground recharge and rainwater harvesting tanks',
    ],
    idealFor: 'Industrial Sheds, Warehouses, Residential Bungalows & Farmhouses',
  },
  {
    id: 'asa-tile-roof-sheet',
    name: 'ASA Tile Roof Sheet',
    tagline: 'Architectural Synthetic Resin Spanish Wave Roofing Tiles',
    category: 'Roofing & Drainage',
    categoryIcon: '🏡',
    status: 'AVAILABLE',
    icon: '🏡',
    themeColor: '#b45309',
    badgeText: 'Luxury Spanish Tile',
    price: 'Direct Supply / Sheet',
    quickSpecs: ['Weather-Grade ASA', 'Non-Fading Color', 'Lightweight & Shatterproof'],
    description:
      'Premium Spanish tile-style synthetic resin roofing sheets coated with weather-grade ASA resin. Combines timeless Mediterranean aesthetic luxury with modern high-strength durability.',
    highlights: [
      'Classic Roman/Spanish clay tile visual elegance without heavy structural load',
      'ASA surface layer guarantees long-lasting color stability against UV fading',
      'Superb acoustic and thermal insulation (rain sound muffling & heat reflection)',
      '100% waterproof, wind-resistant, shatter-proof, and hail-resistant',
      'Zero maintenance — self-cleaning surface washes clean in the rain',
    ],
    idealFor: 'Luxury Bungalows, Resorts, Farmhouses, Gazebos & Aesthetic Cottages',
  },
  {
    id: 'solar-ac',
    name: 'Solar AC — GLOBAL CHOICE BRAND',
    tagline: 'UP TO 70% LESS POWER CONSUMPTION • Solar-Powered Air Conditioning System',
    category: 'HVAC & Heating',
    categoryIcon: '☀️',
    status: 'AVAILABLE',
    hideContact: true,
    icon: '☀️',
    themeColor: '#059669',
    badgeText: 'UP TO 70% LESS POWER',
    brandLabel: 'GLOBAL CHOICE BRAND',
    image: '/assets/images/global-choice-solar-ac.jpg',
    gallery: [
      '/assets/images/global-choice-solar-ac.jpg',
    ],
    quickSpecs: ['UP TO 70% LESS POWER CONSUMPTION', 'Solar + Inverter + Grid', '12 Yrs Compressor Warranty', '5 Yrs PCB Warranty'],
    operatingOptions: [
      { title: 'Inverter + Battery', desc: 'Operates using an inverter and battery.' },
      { title: 'Direct Electricity', desc: 'Operates using a regular electricity connection.' },
      { title: 'Solar Power', desc: 'Operates using solar energy.' },
    ],
    warranties: [
      { years: '12 YEARS WARRANTY', part: 'Compressor' },
      { years: '5 YEARS WARRANTY', part: 'PCB (Printed Circuit Board)' },
    ],
    description:
      'GLOBAL CHOICE BRAND energy-efficient Solar AC showcases clean solar-powered cooling alongside seamless compatibility with inverter backup and regular grid power—designed for UP TO 70% LESS POWER CONSUMPTION.',
    highlights: [
      'Energy Efficiency: Engineered for UP TO 70% LESS POWER CONSUMPTION',
      'Three Operating Options: Inverter + Battery, Direct Electricity, and Solar Power',
      'Solar-Powered Operation: Runs directly on solar energy during peak sunshine hours',
      '12 YEARS WARRANTY – Compressor for reliable cooling performance',
      '5 YEARS WARRANTY – PCB (Printed Circuit Board) for electronic peace of mind',
    ],
    idealFor: 'Homes, Offices, Shops, Clinics, Bungalows & Sustainable Living Spaces',
  },
  {
    id: 'wpc-door-frame',
    name: 'WPC Door and Frame',
    tagline: '100% Waterproof & Termite-Proof Wood Polymer Composite Doors',
    category: 'Doors & Interiors',
    categoryIcon: '🚪',
    status: 'AVAILABLE',
    icon: '🚪',
    themeColor: '#854d0e',
    badgeText: 'Termite & Water Proof',
    price: 'Standard & Custom Sizes',
    quickSpecs: ['100% Waterproof', 'Termite-Proof Lifetime', 'Flame Retardant Green'],
    description:
      'High-density solid Wood Polymer Composite (WPC) doors and door frames combining the natural beauty of wood with polymer resistance against water, termites, and flame.',
    highlights: [
      '100% waterproof & moisture-proof — never swells, rots, or warps in water',
      'Lifetime guarantee against termites, white ants, and wood-boring pests',
      'Self-extinguishing flame-retardant material with high fire safety',
      'High screw-holding capacity, smooth finish ready for paint, polish, or laminate',
      'Eco-friendly green product saving trees and natural forests',
    ],
    idealFor: 'Bathrooms, Kitchens, Balconies, Residential Flats, Villas & Hotels',
  },
];

function ProductCard({ prod }) {
  const [activeImg, setActiveImg] = useState(prod.image || (prod.gallery && prod.gallery[0]) || null);
  const isComingSoon = prod.status === 'COMING SOON';

  return (
    <article key={prod.id} className={`product-range-card modern-card ${prod.brandLabel ? 'gc-catalog-card' : ''}`}>
      {/* Product Image Wrap (If images available) */}
      {prod.image && (
        <div className="product-card-image-wrap">
          <img
            src={activeImg}
            alt={prod.name}
            width="360"
            height="230"
            loading="lazy"
            className="product-card-img"
          />
          {prod.price && (
            <span className="product-price-badge">{prod.price}</span>
          )}
          {!prod.price && prod.brandLabel && (
            <span className="product-price-badge gc-card-brand-badge">{prod.brandLabel}</span>
          )}
        </div>
      )}

      {/* Gallery Thumbnails */}
      {prod.gallery && prod.gallery.length > 1 && (
        <div className="product-gallery-thumbs" aria-label={`${prod.name} photos`}>
          {prod.gallery.map((imgUrl, i) => (
            <button
              key={i}
              type="button"
              className={`product-thumb-btn ${activeImg === imgUrl ? 'active' : ''}`}
              onClick={() => setActiveImg(imgUrl)}
              aria-label={`View photo ${i + 1} of ${prod.name}`}
            >
              <img src={imgUrl} alt={`${prod.name} preview ${i + 1}`} className="product-thumb-img" />
            </button>
          ))}
        </div>
      )}

      {/* Card Header Bar */}
      <div className="product-card-banner">
        <div className="product-icon-wrap" aria-hidden="true">
          <span>{prod.icon}</span>
        </div>
        <div className="product-meta-wrap">
          <span className="product-category-chip">{prod.category}</span>
          {isComingSoon ? (
            <span className="badge-status badge-coming-soon">
              <span className="pulsing-dot"></span> COMING SOON
            </span>
          ) : (
            <span className="badge-status badge-available">
              ✓ AVAILABLE
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="product-card-content">
        <h3 className="product-card-title">{prod.name}</h3>
        <p className="product-card-tagline">{prod.tagline}</p>

        {/* Quick Specs Pills */}
        <div className="product-quick-specs">
          {prod.quickSpecs.map((spec, i) => (
            <span key={i} className="quick-spec-pill">
              {spec}
            </span>
          ))}
        </div>

        {/* Dedicated Highlight Rate Strip for Products */}
        {prod.price && (
          <div className="product-price-highlight-strip" aria-label="Official Rate">
            <span className="price-strip-label">Official Rate:</span>
            <strong className="price-strip-value">{prod.price}</strong>
          </div>
        )}

        {/* GLOBAL CHOICE BRAND Energy & Warranty Strip */}
        {prod.brandLabel && (
          <div className="gc-card-callout-box" aria-label="Brand Power & Warranty Highlights">
            <div className="gc-card-saving-pill">⚡ UP TO 70% LESS POWER CONSUMPTION</div>
            {prod.operatingOptions && (
              <div className="gc-card-modes-row">
                {prod.operatingOptions.map((opt, idx) => (
                  <span key={idx} className="gc-card-mode-chip" title={opt.desc}>
                    {opt.title}
                  </span>
                ))}
              </div>
            )}
            {prod.warranties && (
              <div className="gc-card-warranty-row">
                {prod.warranties.map((w, idx) => (
                  <div key={idx} className="gc-card-warranty-pill">
                    <strong>{w.years}</strong>
                    <span>{w.part}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Core Selling Points Highlight Area */}
        {prod.featuredBenefits && prod.featuredBenefits.length > 0 && (
          <div className="product-featured-benefits-box" aria-label="Core Product Selling Points">
            <div className="featured-benefits-header-bar">
              <span className="featured-benefits-header-badge">★ CORE MANUFACTURER GUARANTEES</span>
            </div>
            {prod.featuredBenefits.map((fb, idx) => (
              <div key={idx} className={`featured-benefit-card ${fb.type}`}>
                <div className="featured-benefit-icon-wrap" aria-hidden="true">
                  {fb.type === 'maintenance' ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <polyline points="9 12 11 14 15 10" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                      <circle cx="12" cy="14" r="2.5" fill="currentColor" opacity="0.3" />
                    </svg>
                  )}
                </div>
                <div className="featured-benefit-text">
                  <span className="featured-benefit-tag">{fb.tag}</span>
                  <strong className="featured-benefit-title">{fb.title}</strong>
                  <p className="featured-benefit-desc">{fb.desc}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="product-card-desc">{prod.description}</p>

        {/* Highlight Box */}
        <div className="product-highlights-box">
          <div className="highlights-header">
            <span className="highlights-title">Key Engineering Highlights:</span>
            <span className="badge-pill-accent">{prod.badgeText}</span>
          </div>
          <ul className="product-highlights-list">
            {prod.highlights.map((item, idx) => (
              <li key={idx}>
                <span className="check-bullet">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="product-ideal-box">
          <span className="ideal-label">📍 Ideal For:</span>
          <span className="ideal-text">{prod.idealFor}</span>
        </div>
      </div>
    </article>
  );
}

export default function OtherProductsSection({ showHeader = true }) {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryCounts = productsData.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});

  const categories = [
    { key: 'ALL', label: 'All Products', count: productsData.length },
    { key: 'Water Conditioning', label: 'Water Softener / Conditioner', count: categoryCounts['Water Conditioning'] || 1, icon: '💧' },
    { key: 'Waterless Sanitation', label: 'Waterless Sanitation', count: categoryCounts['Waterless Sanitation'] || 2, icon: '🚻' },
    { key: 'HVAC & Heating', label: 'HVAC & Solar', count: categoryCounts['HVAC & Heating'] || 2, icon: '♨️' },
    { key: 'Roofing & Drainage', label: 'Roofing & Gutters', count: categoryCounts['Roofing & Drainage'] || 3, icon: '🛡️' },
    { key: 'PUF Panels', label: 'PUF Panels', count: categoryCounts['PUF Panels'] || 2, icon: '🏗️' },
    { key: 'Doors & Interiors', label: 'WPC Doors', count: categoryCounts['Doors & Interiors'] || 1, icon: '🚪' },
  ];

  const filteredProducts = productsData.filter((prod) => {
    const matchesCategory = activeCategory === 'ALL' || prod.category === activeCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="other-products" className="section-py other-products-section">
      <span id="products" style={{ display: 'block', position: 'relative', top: '-80px', visibility: 'hidden' }}></span>
      <div className="container">
        {/* Section Header */}
        {showHeader && (
          <div className="section-header">
            <span className="section-badge">Eco-Friendly &amp; Building Solutions</span>
            <h2 className="section-title">
              Our Extended Range of <span className="text-gradient">Sustainable Products</span>
            </h2>
            <p className="section-desc">
              Along with MOLLISAQUA® Water Conditioners, Param Industries brings you innovative green technologies, advanced anti-corrosion roofing, energy-saving systems, and durable building solutions.
            </p>
          </div>
        )}

        {/* Search & Filter Bar */}
        <div className="product-filter-control-panel">
          <div className="product-search-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" style={{ width: 18, height: 18, color: '#94a3b8' }}>
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              type="text"
              placeholder="Search products (e.g. Urinal, Coupling, Heat Pump, PUF, NC Roof, Solar AC, Door)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search sustainable products"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="clear-search-btn"
                aria-label="Clear search query"
              >
                ✕
              </button>
            )}
          </div>

          <div className="product-category-tabs" role="tablist" aria-label="Filter products by category">
            {categories.map((cat) => (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.key}
                className={`product-cat-pill ${activeCategory === cat.key ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.key)}
              >
                {cat.icon && <span style={{ marginRight: '6px' }}>{cat.icon}</span>}
                {cat.label} <span className="cat-pill-count">{cat.count}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Results Count & Helper */}
        <div className="product-results-summary">
          <span>Showing <strong>{filteredProducts.length}</strong> of <strong>{productsData.length}</strong> Products</span>
          {activeCategory !== 'ALL' && (
            <button
              type="button"
              className="reset-filter-link"
              onClick={() => {
                setActiveCategory('ALL');
                setSearchQuery('');
              }}
            >
              Reset Filters ↺
            </button>
          )}
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="no-products-found">
            <span style={{ fontSize: '3rem' }}>🔍</span>
            <h3>No products matching "{searchQuery}"</h3>
            <p>Try searching for keywords like "Urinal", "Coupling", "Roof", "PUF", "Solar", or "Door".</p>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('ALL');
              }}
              style={{ marginTop: '1rem' }}
            >
              Clear Search &amp; Show All Products
            </button>
          </div>
        ) : (
          <div className="product-range-grid">
            {filteredProducts.map((prod) => (
              <ProductCard
                key={prod.id}
                prod={prod}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
