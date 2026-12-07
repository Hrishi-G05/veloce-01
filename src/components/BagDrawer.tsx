import React, { useEffect, useState } from 'react';
import { DROP_META } from '../data/veloce';

export interface BagItem {
  key: string;
  colorwayName: string;
  sku: string;
  image: string;
  ukSize: string;
  euSize: string;
  price: number;
  quantity: number;
}

interface BagDrawerProps {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
}

export const BagDrawer: React.FC<BagDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}) => {
  const [demoReserved, setDemoReserved] = useState(false);

  useEffect(() => {
    if (!open) {
      setDemoReserved(false);
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      className="bag-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <aside
        className="bag-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bag-drawer-title"
      >
        <div className="bag-drawer__header">
          <h2 id="bag-drawer-title" className="bag-drawer__title">
            Your Bag ({totalCount})
          </h2>
          <button
            type="button"
            className="bag-drawer__close"
            onClick={onClose}
            aria-label="Close bag drawer"
          >
            Close ×
          </button>
        </div>

        <div className="bag-drawer__body">
          {items.length === 0 ? (
            <div className="bag-empty">
              <p>Your bag is currently empty.</p>
              <a
                href="#configurator"
                className="add-to-bag-btn"
                style={{ textDecoration: 'none', justifyContent: 'center' }}
                onClick={onClose}
              >
                Select Colorway &amp; Size
              </a>
            </div>
          ) : (
            <ul className="bag-item-list">
              {items.map((item) => (
                <li key={item.key} className="bag-item-card">
                  <div className="bag-item-thumb">
                    <img src={item.image} alt="" />
                  </div>
                  <div className="bag-item-info">
                    <div className="bag-item-top">
                      <span>
                        {DROP_META.product} — {item.colorwayName}
                      </span>
                      <span>£{item.price * item.quantity}</span>
                    </div>
                    <div className="bag-item-meta">
                      <span>
                        UK {item.ukSize} / EU {item.euSize}
                      </span>
                      <span>{item.sku}</span>
                    </div>
                    <div className="bag-item-actions">
                      <div className="bag-qty-group">
                        <button
                          type="button"
                          className="bag-qty-btn"
                          aria-label={`Decrease quantity for ${item.colorwayName} UK ${item.ukSize}`}
                          onClick={() => onUpdateQty(item.key, -1)}
                        >
                          −
                        </button>
                        <span className="bag-qty-val">{item.quantity}</span>
                        <button
                          type="button"
                          className="bag-qty-btn"
                          aria-label={`Increase quantity for ${item.colorwayName} UK ${item.ukSize}`}
                          onClick={() => onUpdateQty(item.key, 1)}
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        className="bag-remove-btn"
                        onClick={() => onRemoveItem(item.key)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="bag-drawer__footer">
            <div className="bag-subtotal-row">
              <span>
                Subtotal ({totalCount} {totalCount === 1 ? 'pair' : 'pairs'})
              </span>
              <span>£{subtotal}</span>
            </div>

            {demoReserved ? (
              <div className="bag-demo-notice" role="status">
                Demo checkout preview — no order or payment was processed.
              </div>
            ) : (
              <button
                type="button"
                className="add-to-bag-btn"
                onClick={() => setDemoReserved(true)}
              >
                <span>Reserve Drop Allocation</span>
                <span>£{subtotal}</span>
              </button>
            )}

            <button
              type="button"
              className="bag-remove-btn"
              onClick={onClearBag}
              style={{ width: '100%', padding: '10px' }}
            >
              Clear Bag
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
