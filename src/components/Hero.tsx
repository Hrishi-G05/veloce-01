import React, { useEffect, useState } from 'react';
import { COLORWAYS, DROP_META, type Colorway } from '../data/veloce';
import { VeloceShoeVisual } from './VeloceShoeVisual';

interface HeroProps {
  activeColorway: Colorway;
  onSelectColorway: (colorway: Colorway) => void;
}

export const Hero: React.FC<HeroProps> = ({
  activeColorway,
  onSelectColorway,
}) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let rafId: number | null = null;

    const updateScroll = () => {
      rafId = null;
      setScrollY(Math.min(window.scrollY, 640));
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="hero"
      className="hero-section"
      aria-labelledby="hero-heading"
      style={{ '--hero-scroll': scrollY } as React.CSSProperties}
    >
      <div className="hero-banner">
        <div className="hero-parallax-watermark" aria-hidden="true">
          VELOCE 01
        </div>

        <div className="container hero-editorial">
          <div className="hero-parallax-title">
            <h1 id="hero-heading" className="hero-title">
              {DROP_META.product}
            </h1>
            <div className="hero-meta-line">
              <span className="hero-edition-badge">
                Edition {activeColorway.edition}
              </span>
              <span>{activeColorway.weightGrams}</span>
              <span>{DROP_META.stackHeight}</span>
              <span>{DROP_META.releaseDate}</span>
            </div>
          </div>

          <div className="hero-editorial__cta-col">
            <p className="hero-lead">
              Carbon-plated urban runner built for high-cadence asphalt. 110 gsm
              warp knit upper, forked 3K carbon plate, and supercritical
              nitrogen foam in three limited colorways.
            </p>
            <div className="hero-cta-row">
              <a href="#configurator" className="btn-hero-dark">
                <span>Quick Buy — {DROP_META.priceFormatted}</span>
                <span className="btn-arrow" aria-hidden="true">
                  ↓
                </span>
              </a>
              <a href="#materials" className="btn-hero-light">
                Materials
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container hero-stage-wrap">
        <div className="hero-parallax-shoe">
          <VeloceShoeVisual colorway={activeColorway} variant="hero" />
        </div>

        <div className="hero-stage-footer">
          <div className="hero-stage-meta">
            <span className="hero-stage-name">{activeColorway.name}</span>
            <span className="hero-stage-spec">
              {activeColorway.accentLabel} · {activeColorway.sku}
            </span>
          </div>

          <div
            className="hero-quick-swatches"
            role="radiogroup"
            aria-label="Preview colorway in showcase"
          >
            {COLORWAYS.map((cw) => {
              const isSelected = cw.id === activeColorway.id;
              return (
                <button
                  key={cw.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  aria-label={`Preview ${cw.name}`}
                  className={`hero-swatch-pill ${
                    isSelected ? 'hero-swatch-pill--active' : ''
                  }`}
                  onClick={() => onSelectColorway(cw)}
                >
                  <span
                    className="hero-swatch-dot"
                    style={{ backgroundColor: cw.swatchPrimary }}
                    aria-hidden="true"
                  />
                  <span>{cw.name.split(' / ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
