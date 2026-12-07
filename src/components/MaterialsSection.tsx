import React, { useState } from 'react';
import { MATERIAL_SPECS, type Colorway } from '../data/veloce';

interface MaterialsSectionProps {
  activeColorway: Colorway;
}

export const MaterialsSection: React.FC<MaterialsSectionProps> = ({
  activeColorway,
}) => {
  const [activeId, setActiveId] = useState(MATERIAL_SPECS[0].id);
  const activeSpec =
    MATERIAL_SPECS.find((m) => m.id === activeId) || MATERIAL_SPECS[0];

  return (
    <section
      id="materials"
      className="section-block section-dark"
      aria-labelledby="materials-heading"
    >
      <div className="container">
        <div className="section-header section-header--dark">
          <h2 id="materials-heading" className="section-title">
            Materials &amp; Chassis
          </h2>
          <p className="section-meta">
            Carbon Plate · Knit Upper · Nitrogen Foam
          </p>
        </div>

        <div className="mat-explorer">
          {/* Left: 3 Interactive Material Layer Pills (All 3 specs readable at a glance) */}
          <div
            className="mat-layer-list"
            role="tablist"
            aria-label="Material architecture layers"
          >
            {MATERIAL_SPECS.map((item) => {
              const isSelected = item.id === activeSpec.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`mat-panel-${item.id}`}
                  id={`mat-tab-${item.id}`}
                  className={`mat-layer-btn ${
                    isSelected ? 'mat-layer-btn--active' : ''
                  }`}
                  onClick={() => setActiveId(item.id)}
                >
                  <div className="mat-layer-btn__head">
                    <span className="mat-layer-index">{item.index}</span>
                    <span className="mat-layer-title">{item.title}</span>
                    <span className="mat-layer-metric">
                      {item.metric} <small>{item.metricUnit}</small>
                    </span>
                  </div>
                  <p className="mat-layer-preview">{item.summary}</p>
                </button>
              );
            })}
          </div>

          {/* Right: Live Macro Anatomy Stage + Animated Spec Readout */}
          <div
            id={`mat-panel-${activeSpec.id}`}
            role="tabpanel"
            aria-labelledby={`mat-tab-${activeSpec.id}`}
            className="mat-stage-panel"
          >
            <div className="mat-macro-stage">
              <img
                src={activeColorway.image}
                alt={`${activeColorway.name} ${activeSpec.title} macro view`}
                className={`mat-macro-img ${activeSpec.zoomClass}`}
              />
              <div
                className="mat-beacon"
                style={{
                  left: activeSpec.beaconPos.x,
                  top: activeSpec.beaconPos.y,
                }}
                aria-hidden="true"
              >
                <span className="mat-beacon__pulse" />
                <span className="mat-beacon__dot" />
              </div>
              <div className="mat-macro-pill">
                {activeSpec.index} · {activeSpec.calloutZone}
              </div>
            </div>

            <div className="mat-detail-body">
              <div className="mat-detail-hero">
                <span className="mat-detail-num">{activeSpec.metric}</span>
                <div>
                  <span className="mat-detail-unit">{activeSpec.metricUnit}</span>
                  <h3 className="mat-detail-title">{activeSpec.title}</h3>
                </div>
              </div>

              <div className="mat-bars">
                {activeSpec.bars.map((bar) => (
                  <div key={bar.label} className="mat-bar-item">
                    <div className="mat-bar-head">
                      <span>{bar.label}</span>
                      <span>{bar.valueText}</span>
                    </div>
                    <div className="mat-bar-track">
                      <div
                        className="mat-bar-fill"
                        style={{ width: `${bar.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <dl className="mat-mini-specs">
                {activeSpec.specs.map((spec) => (
                  <div key={spec.label} className="mat-mini-spec-cell">
                    <dt>{spec.label}</dt>
                    <dd>{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
