import React, { useState } from 'react';
import {
  COLORWAYS,
  DROP_META,
  UK_SIZES,
  type CameraAngle,
  type Colorway,
  type SizeOption,
} from '../data/veloce';
import { VeloceShoeVisual } from './VeloceShoeVisual';

interface ConfiguratorProps {
  activeColorway: Colorway;
  onSelectColorway: (colorway: Colorway) => void;
  selectedSize: SizeOption | null;
  onSelectSize: (size: SizeOption) => void;
  onAddToBag: (colorway: Colorway, size: SizeOption) => void;
}

export const Configurator: React.FC<ConfiguratorProps> = ({
  activeColorway,
  onSelectColorway,
  selectedSize,
  onSelectSize,
  onAddToBag,
}) => {
  const [sizePromptVisible, setSizePromptVisible] = useState(false);
  const [cameraAngle, setCameraAngle] = useState<CameraAngle>('lateral');

  const handleSizeClick = (size: SizeOption) => {
    if (!size.inStock) return;
    onSelectSize(size);
    setSizePromptVisible(false);
  };

  const handleAddClick = () => {
    if (!selectedSize || !selectedSize.inStock) {
      setSizePromptVisible(true);
      return;
    }
    setSizePromptVisible(false);
    onAddToBag(activeColorway, selectedSize);
  };

  const activeIndex =
    COLORWAYS.findIndex((c) => c.id === activeColorway.id) + 1;

  return (
    <section
      id="configurator"
      className="section-block config-studio-section"
      aria-labelledby="configurator-heading"
    >
      <div className="container">
        <div className="config-studio-top">
          <div>
            <h2 id="configurator-heading" className="section-title">
              Configure Your Pair
            </h2>
            <p className="config-studio-subtitle">
              {activeColorway.name} · {activeColorway.accentLabel} ·{' '}
              {activeColorway.sku} · {activeColorway.weightGrams}
            </p>
          </div>

          <div className="config-studio-badges">
            <span
              className={`stage-badge ${
                activeColorway.isLimited ? 'stage-badge--limited' : ''
              }`}
            >
              {activeColorway.stockBadge}
            </span>
            <span className="config-price-pill">
              {DROP_META.priceFormatted}
            </span>
          </div>
        </div>

        <div className="config-studio-stage">
          <div className="config-stage-watermark" aria-hidden="true">
            0{activeIndex}
          </div>

          <div className="config-stage-visual">
            <VeloceShoeVisual
              colorway={activeColorway}
              variant="stage"
              cameraAngle={cameraAngle}
              onSelectAngle={setCameraAngle}
            />
          </div>

          <div className="config-stage-notes-row">
            <span>
              <strong>Upper:</strong> {activeColorway.upperSpec}
            </span>
            <span>
              <strong>Chassis:</strong> {activeColorway.midsoleSpec}
            </span>
          </div>
        </div>

        <div className="config-dock">
          <div className="config-dock-block">
            <div className="control-group-header">
              <span id="colorway-group-label" className="control-label">
                1. Colorway
              </span>
              <span className="control-value">{activeColorway.name}</span>
            </div>

            <div
              className="colorway-strip"
              role="radiogroup"
              aria-labelledby="colorway-group-label"
            >
              {COLORWAYS.map((cw) => {
                const isSelected = cw.id === activeColorway.id;
                return (
                  <button
                    key={cw.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={`colorway-btn ${
                      isSelected ? 'colorway-btn--selected' : ''
                    }`}
                    onClick={() => onSelectColorway(cw)}
                  >
                    <span className="colorway-thumb" aria-hidden="true">
                      <img
                        src={cw.image}
                        alt=""
                        className="colorway-thumb__img"
                      />
                    </span>
                    <span className="colorway-btn__text">
                      <span className="colorway-name">{cw.name}</span>
                      <span className="colorway-accent-label">
                        {cw.accentLabel}
                      </span>
                    </span>
                    <span className="swatch-dot" aria-hidden="true">
                      <span style={{ backgroundColor: cw.swatchPrimary }} />
                      <span style={{ backgroundColor: cw.swatchSecondary }} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="config-dock-bottom">
            <div className="config-dock-sizes">
              <div className="control-group-header">
                <span id="size-group-label" className="control-label">
                  2. Select Size{' '}
                  {selectedSize
                    ? `· UK ${selectedSize.uk} / EU ${selectedSize.eu} (${selectedSize.cm} cm)`
                    : '(UK / EU)'}
                </span>
                <a href="#size-guide" className="size-guide-inline-link">
                  Size Guide
                </a>
              </div>

              <div
                className={`size-grid ${
                  sizePromptVisible && !selectedSize ? 'size-grid--attention' : ''
                }`}
                role="group"
                aria-labelledby="size-group-label"
              >
                {UK_SIZES.map((size) => {
                  const isSelected = selectedSize?.uk === size.uk;
                  const isOos = !size.inStock;
                  const isLow = size.inStock && size.stockNote === 'Low Stock';

                  return (
                    <button
                      key={size.uk}
                      type="button"
                      disabled={isOos}
                      aria-disabled={isOos}
                      aria-pressed={isSelected}
                      aria-label={`UK ${size.uk}, EU ${size.eu}, ${size.stockNote}`}
                      className={[
                        'size-tile',
                        isSelected ? 'size-tile--selected' : '',
                        isOos ? 'size-tile--oos' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      onClick={() => handleSizeClick(size)}
                    >
                      <span className="size-tile__top">
                        <span className="size-tile__uk">UK {size.uk}</span>
                        <span className="size-tile__eu">EU {size.eu}</span>
                      </span>
                      <span
                        className={[
                          'size-tile__status',
                          isOos ? 'size-tile__status--oos' : '',
                          isLow ? 'size-tile__status--low' : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                      >
                        {size.stockNote}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="config-dock-cta">
              {sizePromptVisible && !selectedSize && (
                <div className="size-inline-prompt" role="alert">
                  Select an in-stock UK size (UK 6, 8, 9, or 11) before adding
                  to bag.
                </div>
              )}

              <button
                type="button"
                className={`add-to-bag-btn ${
                  !selectedSize ? 'add-to-bag-btn--locked' : ''
                }`}
                aria-disabled={!selectedSize}
                onClick={handleAddClick}
              >
                <span>
                  {selectedSize
                    ? `Add to Bag — UK ${selectedSize.uk} / EU ${selectedSize.eu}`
                    : 'Add to Bag — Select Size'}
                </span>
                <span>{DROP_META.priceFormatted}</span>
              </button>

              <p className="config-guarantee">
                Edition {activeColorway.edition} · Express courier included ·
                14-day unworn returns.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
