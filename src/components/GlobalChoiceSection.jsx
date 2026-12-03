import React from 'react';

const operatingOptions = [
  {
    id: 'inverter-battery',
    title: 'Inverter + Battery',
    description: 'Operates smoothly using an inverter and battery backup for uninterrupted comfort.',
    badge: 'Backup Ready',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="7" width="18" height="12" rx="2" />
        <line x1="22" y1="11" x2="22" y2="15" />
        <path d="M11 10l-2 3h4l-2 3" />
      </svg>
    ),
  },
  {
    id: 'direct-electricity',
    title: 'Direct Electricity',
    description: 'Operates reliably using a regular AC grid electricity connection whenever needed.',
    badge: 'Grid Compatible',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    id: 'solar-power',
    title: 'Solar Power',
    description: 'Operates using clean solar energy to maximize daytime efficiency and reduce grid load.',
    badge: 'Eco Solar PV',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <line x1="12" y1="2" x2="12" y2="5" />
        <line x1="12" y1="19" x2="12" y2="22" />
        <line x1="4.93" y1="4.93" x2="7.05" y2="7.05" />
        <line x1="16.95" y1="16.95" x2="19.07" y2="19.07" />
        <line x1="2" y1="12" x2="5" y2="12" />
        <line x1="19" y1="12" x2="22" y2="12" />
        <line x1="4.93" y1="19.07" x2="7.05" y2="16.95" />
        <line x1="16.95" y1="7.05" x2="19.07" y2="4.93" />
      </svg>
    ),
  },
];

function WarrantyBadges({ compact = false }) {
  return (
    <div className={`gc-warranty-grid ${compact ? 'gc-warranty-compact' : ''}`} role="region" aria-label="Product Warranty Details">
      <div className="gc-warranty-card gc-warranty-compressor">
        <div className="gc-warranty-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <polyline points="9 12 11 14 15 10" />
          </svg>
        </div>
        <div className="gc-warranty-body">
          <span className="gc-warranty-years">12 YEARS WARRANTY</span>
          <span className="gc-warranty-component">Compressor</span>
        </div>
      </div>

      <div className="gc-warranty-card gc-warranty-pcb">
        <div className="gc-warranty-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="4" width="16" height="16" rx="2" />
            <rect x="9" y="9" width="6" height="6" />
            <line x1="9" y1="1" x2="9" y2="4" />
            <line x1="15" y1="1" x2="15" y2="4" />
            <line x1="9" y1="20" x2="9" y2="23" />
            <line x1="15" y1="20" x2="15" y2="23" />
            <line x1="20" y1="9" x2="23" y2="9" />
            <line x1="20" y1="14" x2="23" y2="14" />
            <line x1="1" y1="9" x2="4" y2="9" />
            <line x1="1" y1="14" x2="4" y2="14" />
          </svg>
        </div>
        <div className="gc-warranty-body">
          <span className="gc-warranty-years">5 YEARS WARRANTY</span>
          <span className="gc-warranty-component">PCB (Printed Circuit Board)</span>
        </div>
      </div>
    </div>
  );
}

export default function GlobalChoiceSection() {
  return (
    <section id="global-choice" className="section-py gc-showcase-section" aria-label="GLOBAL CHOICE BRAND Energy-Efficient Appliances">
      <div className="container">
        {/* Brand Header & Hero Marketing Message */}
        <div className="gc-brand-hero-banner">
          <div className="gc-brand-hero-top">
            <span className="gc-brand-pill">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" style={{ width: 16, height: 16 }} aria-hidden="true">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              GLOBAL CHOICE BRAND
            </span>
            <span className="gc-brand-sub-pill">Energy-Efficient Home Appliances</span>
          </div>

          <h2 className="gc-brand-main-title">
            Next-Generation <span className="gc-text-highlight">Solar AC &amp; Heat Pump</span> Solutions
          </h2>

          <div className="gc-power-saving-callout" role="region" aria-label="Energy Efficiency Highlight">
            <div className="gc-power-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </div>
            <div className="gc-power-text">
              <span className="gc-power-eyebrow">ENERGY EFFICIENCY ADVANTAGE</span>
              <strong className="gc-power-headline">UP TO 70% LESS POWER CONSUMPTION</strong>
              <span className="gc-power-note">
                Engineered for high efficiency across solar, inverter, and grid modes (actual savings depend on installation, solar availability, and usage conditions).
              </span>
            </div>
          </div>

          {/* Three Operating Options Overview */}
          <div className="gc-operating-section">
            <div className="gc-operating-header">
              <h3>Three Flexible Operating Options</h3>
              <p>Built for modern energy independence—seamlessly switch or operate across all three power sources:</p>
            </div>
            <div className="gc-operating-grid">
              {operatingOptions.map((opt, index) => (
                <div key={opt.id} className="gc-operating-card">
                  <div className="gc-operating-card-top">
                    <div className="gc-operating-icon">{opt.icon}</div>
                    <span className="gc-operating-step">Option 0{index + 1}</span>
                  </div>
                  <span className="gc-operating-badge">{opt.badge}</span>
                  <h4>{opt.title}</h4>
                  <p>{opt.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Separate Product Section A: SOLAR AC */}
        <article id="solar-ac-section" className="gc-product-showcase gc-solar-ac-card" aria-labelledby="gc-solar-ac-heading">
          <div className="gc-product-grid">
            <div className="gc-product-visual-col">
              <div className="gc-visual-frame">
                <span className="gc-visual-brand-tag">GLOBAL CHOICE BRAND</span>
                <span className="gc-visual-efficiency-tag">UP TO 70% LESS POWER CONSUMPTION</span>
                <img
                  src="/assets/images/global-choice-solar-ac.jpg"
                  alt="GLOBAL CHOICE BRAND Energy-Efficient Solar AC System with Solar Panels"
                  width="640"
                  height="480"
                  loading="lazy"
                  className="gc-product-img"
                />
                <div className="gc-visual-caption-bar">
                  <span>☀️ Solar-Powered Cooling</span>
                  <span>•</span>
                  <span>🔋 3-Mode Compatible</span>
                </div>
              </div>
            </div>

            <div className="gc-product-info-col">
              <div className="gc-product-label-row">
                <span className="gc-section-tag">SOLAR AC</span>
                <span className="gc-brand-inline-tag">GLOBAL CHOICE BRAND</span>
              </div>

              <h3 id="gc-solar-ac-heading" className="gc-product-title">
                Solar Air Conditioner (Solar AC)
              </h3>

              <div className="gc-inline-saving-banner">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
                <span>UP TO 70% LESS POWER CONSUMPTION</span>
              </div>

              <p className="gc-product-desc">
                Experience smart, sustainable cooling designed for high energy efficiency. The GLOBAL CHOICE BRAND Solar AC leverages direct solar photovoltaic power during peak daytime heat while supporting full multi-source flexibility.
              </p>

              {/* Three Operating Options inside Solar AC */}
              <div className="gc-mini-options-box">
                <div className="gc-mini-box-title">Supports Three Operating Options:</div>
                <div className="gc-mini-options-list">
                  <div className="gc-mini-opt-item">
                    <span className="gc-mini-opt-icon" aria-hidden="true">🔋</span>
                    <div>
                      <strong>Inverter + Battery</strong>
                      <span>Operates using an inverter and battery</span>
                    </div>
                  </div>
                  <div className="gc-mini-opt-item">
                    <span className="gc-mini-opt-icon" aria-hidden="true">⚡</span>
                    <div>
                      <strong>Direct Electricity</strong>
                      <span>Operates using a regular electricity connection</span>
                    </div>
                  </div>
                  <div className="gc-mini-opt-item">
                    <span className="gc-mini-opt-icon" aria-hidden="true">☀️</span>
                    <div>
                      <strong>Solar Power</strong>
                      <span>Operates using solar energy</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Key Highlights */}
              <ul className="gc-feature-bullets">
                <li>
                  <span className="gc-bullet-check" aria-hidden="true">✓</span>
                  <span><strong>Solar-Powered Operation:</strong> Prioritizes solar energy during sunshine hours to minimize grid draw.</span>
                </li>
                <li>
                  <span className="gc-bullet-check" aria-hidden="true">✓</span>
                  <span><strong>High-Efficiency Cooling:</strong> Variable-speed compressor engineered for UP TO 70% LESS POWER CONSUMPTION.</span>
                </li>
                <li>
                  <span className="gc-bullet-check" aria-hidden="true">✓</span>
                  <span><strong>Seamless Power Versatility:</strong> Compatible with Inverter + Battery, Direct Electricity, and Solar Power.</span>
                </li>
              </ul>

              {/* Warranty Cards */}
              <WarrantyBadges />
            </div>
          </div>
        </article>

        {/* Separate Product Section B: HEAT PUMP */}
        <article id="heat-pump-section" className="gc-product-showcase gc-heat-pump-card" aria-labelledby="gc-heat-pump-heading">
          <div className="gc-product-grid gc-product-grid-reversed">
            <div className="gc-product-visual-col">
              <div className="gc-visual-frame gc-visual-frame-blue">
                <span className="gc-visual-brand-tag">GLOBAL CHOICE BRAND</span>
                <span className="gc-visual-efficiency-tag">UP TO 70% LESS POWER CONSUMPTION</span>
                <img
                  src="/assets/images/global-choice-heat-pump.jpg"
                  alt="GLOBAL CHOICE BRAND Energy-Saving Air-to-Water Heat Pump System"
                  width="640"
                  height="480"
                  loading="lazy"
                  className="gc-product-img"
                />
                <div className="gc-visual-caption-bar">
                  <span>♨️ Thermodynamic Heating</span>
                  <span>•</span>
                  <span>🌱 Eco-Efficient System</span>
                </div>
              </div>
            </div>

            <div className="gc-product-info-col">
              <div className="gc-product-label-row">
                <span className="gc-section-tag gc-section-tag-blue">HEAT PUMP</span>
                <span className="gc-brand-inline-tag">GLOBAL CHOICE BRAND</span>
              </div>

              <h3 id="gc-heat-pump-heading" className="gc-product-title">
                Energy-Saving Heat Pump System
              </h3>

              <div className="gc-inline-saving-banner gc-banner-blue">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
                <span>UP TO 70% LESS POWER CONSUMPTION</span>
              </div>

              <p className="gc-product-desc">
                Advanced air-to-water thermodynamic heating technology that transfers ambient thermal energy to heat water efficiently—delivering reliable hot water with UP TO 70% LESS POWER CONSUMPTION compared to conventional electric heaters.
              </p>

              {/* Three Operating Options inside Heat Pump */}
              <div className="gc-mini-options-box">
                <div className="gc-mini-box-title">Multi-Source Power Compatibility:</div>
                <div className="gc-mini-options-list">
                  <div className="gc-mini-opt-item">
                    <span className="gc-mini-opt-icon" aria-hidden="true">🔋</span>
                    <div>
                      <strong>Inverter + Battery</strong>
                      <span>Operates using an inverter and battery</span>
                    </div>
                  </div>
                  <div className="gc-mini-opt-item">
                    <span className="gc-mini-opt-icon" aria-hidden="true">⚡</span>
                    <div>
                      <strong>Direct Electricity</strong>
                      <span>Operates using a regular electricity connection</span>
                    </div>
                  </div>
                  <div className="gc-mini-opt-item">
                    <span className="gc-mini-opt-icon" aria-hidden="true">☀️</span>
                    <div>
                      <strong>Solar Power</strong>
                      <span>Operates using solar energy</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Key Highlights */}
              <ul className="gc-feature-bullets">
                <li>
                  <span className="gc-bullet-check" aria-hidden="true">✓</span>
                  <span><strong>Thermodynamic Efficiency:</strong> Extracts ambient air heat to reduce electricity usage by UP TO 70% LESS POWER CONSUMPTION.</span>
                </li>
                <li>
                  <span className="gc-bullet-check" aria-hidden="true">✓</span>
                  <span><strong>All-Weather Performance:</strong> Consistent hot water output for homes, villas, apartments, and commercial facilities.</span>
                </li>
                <li>
                  <span className="gc-bullet-check" aria-hidden="true">✓</span>
                  <span><strong>Smart Intelligent Control:</strong> Precision PCB management with insulated storage tank for minimal heat loss.</span>
                </li>
              </ul>

              {/* Warranty Cards */}
              <WarrantyBadges />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
