import React, { useMemo, useState } from 'react';
import { UK_SIZES, type SizeOption } from '../data/veloce';

interface SizeGuideSectionProps {
  selectedSize: SizeOption | null;
  onSelectSize: (size: SizeOption) => void;
}

export const SizeGuideSection: React.FC<SizeGuideSectionProps> = ({
  selectedSize,
  onSelectSize,
}) => {
  const [footCm, setFootCm] = useState(27.0);

  const recommendedSize = useMemo(() => {
    return (
      UK_SIZES.find((row) => Number(row.cm) >= footCm) ||
      UK_SIZES[UK_SIZES.length - 1]
    );
  }, [footCm]);

  return (
    <section
      id="size-guide"
      className="section-block section-concrete"
      aria-labelledby="size-guide-heading"
    >
      <div className="container">
        <div className="size-guide-layout">
          {/* Left: Interactive Fit Finder & Measure Steps */}
          <div className="size-finder-col">
            <div>
              <h2 id="size-guide-heading" className="section-title">
                Size Guide
              </h2>
              <p className="size-finder-lead">
                True to UK performance length on a narrow carbon race last. Use
                the foot-length slider to find your pair, or tap any in-stock
                row to select it.
              </p>
            </div>

            <div className="fit-calc-panel">
              <div className="fit-calc-head">
                <label htmlFor="foot-cm-slider" className="control-label">
                  Foot Length Finder
                </label>
                <span className="fit-cm-readout">{footCm.toFixed(1)} cm</span>
              </div>

              <input
                id="foot-cm-slider"
                type="range"
                min="24.5"
                max="30.0"
                step="0.5"
                value={footCm}
                onChange={(e) => setFootCm(Number(e.target.value))}
                className="fit-slider"
                aria-valuetext={`${footCm.toFixed(1)} centimeters`}
              />

              <div className="fit-slider-scale" aria-hidden="true">
                <span>24.5 cm</span>
                <span>27.0 cm</span>
                <span>30.0 cm</span>
              </div>

              <div className="fit-rec-row">
                <div>
                  <span className="fit-rec-label">Recommended Match</span>
                  <div className="fit-rec-val">
                    UK {recommendedSize.uk} · EU {recommendedSize.eu}
                  </div>
                </div>

                {recommendedSize.inStock ? (
                  <button
                    type="button"
                    className={`fit-apply-btn ${
                      selectedSize?.uk === recommendedSize.uk
                        ? 'fit-apply-btn--active'
                        : ''
                    }`}
                    onClick={() => onSelectSize(recommendedSize)}
                  >
                    {selectedSize?.uk === recommendedSize.uk
                      ? `Selected UK ${recommendedSize.uk}`
                      : `Select UK ${recommendedSize.uk}`}
                  </button>
                ) : (
                  <span className="table-status-pill table-status-pill--oos">
                    Out of Stock
                  </span>
                )}
              </div>
            </div>

            <ol className="measure-steps">
              <li>
                <span className="measure-num">01</span>
                <span>Stand barefoot with your heel lightly touching a wall.</span>
              </li>
              <li>
                <span className="measure-num">02</span>
                <span>Measure to your longest toe in centimeters at day&apos;s end.</span>
              </li>
              <li>
                <span className="measure-num">03</span>
                <span>Half-size up if you run with thicker cushioned socks.</span>
              </li>
            </ol>
          </div>

          {/* Right: Open Architectural Size Conversion Table */}
          <div className="size-table-col">
            <div className="size-guide-wrap">
              <table className="size-table">
                <caption className="sr-only">
                  Veloce 01 UK to EU, US, and centimeter foot length conversion
                  table with stock status
                </caption>
                <thead>
                  <tr>
                    <th scope="col">UK</th>
                    <th scope="col">EU</th>
                    <th scope="col">US</th>
                    <th scope="col">Length</th>
                    <th scope="col">Availability</th>
                  </tr>
                </thead>
                <tbody>
                  {UK_SIZES.map((row) => {
                    const isActive = selectedSize?.uk === row.uk;
                    const isRecommended = recommendedSize.uk === row.uk;
                    const isOos = !row.inStock;
                    const isLow = row.inStock && row.stockNote === 'Low Stock';

                    return (
                      <tr
                        key={row.uk}
                        className={[
                          isActive ? 'size-table__row--active' : '',
                          isRecommended && !isActive
                            ? 'size-table__row--rec'
                            : '',
                          isOos ? 'size-table__row--oos' : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        onClick={() => {
                          if (row.inStock) onSelectSize(row);
                        }}
                        style={{ cursor: row.inStock ? 'pointer' : 'default' }}
                      >
                        <td>
                          <strong>UK {row.uk}</strong>
                          {isActive ? (
                            <span className="row-tag">Selected</span>
                          ) : isRecommended ? (
                            <span className="row-tag row-tag--rec">Match</span>
                          ) : null}
                        </td>
                        <td>EU {row.eu}</td>
                        <td>US {row.us}</td>
                        <td>{row.cm} cm</td>
                        <td>
                          <span
                            className={[
                              'table-status-pill',
                              isOos ? 'table-status-pill--oos' : '',
                              isLow ? 'table-status-pill--low' : '',
                            ]
                              .filter(Boolean)
                              .join(' ')}
                          >
                            {row.stockNote}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
