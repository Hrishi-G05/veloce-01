import React from 'react';
import { SHIPPING_STRIP_ITEMS } from '../data/veloce';

const TICKER_ITEMS = [
  '24H INSURED DISPATCH',
  'EXPRESS COURIER INCLUDED',
  '14-DAY UNWORN RETURNS',
  'SERIALIZED EDITION 001/500',
  '3K CARBON PROPULSION',
];

export const ShippingStrip: React.FC = () => {
  return (
    <section
      id="shipping"
      className="shipping-section"
      aria-label="Shipping and returns information"
    >
      <div className="container">
        <div className="shipping-cards">
          {SHIPPING_STRIP_ITEMS.map((item) => (
            <div key={item.title} className="shipping-card">
              <span className="shipping-stat-pill">{item.stat}</span>
              <div>
                <h2 className="shipping-title">{item.title}</h2>
                <p className="shipping-detail">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="shipping-marquee" aria-hidden="true">
        <div className="shipping-marquee__track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map(
            (text, idx) => (
              <span key={idx} className="shipping-marquee__item">
                <span>{text}</span>
                <span className="shipping-marquee__dot" />
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
};
