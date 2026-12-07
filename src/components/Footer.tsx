import React, { useState } from 'react';
import { DROP_META } from '../data/veloce';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FOOTER_LINKS = [
  { href: '#hero', label: 'Showcase' },
  { href: '#configurator', label: 'Configure' },
  { href: '#materials', label: 'Materials' },
  { href: '#size-guide', label: 'Size Guide' },
  { href: '#shipping', label: 'Shipping' },
];

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setError('Enter an email address to register for drop alerts.');
      setSubmittedEmail(null);
      return;
    }

    if (!EMAIL_PATTERN.test(trimmed)) {
      setError('Enter a valid email address (e.g. runner@domain.com).');
      setSubmittedEmail(null);
      return;
    }

    setError(null);
    setSubmittedEmail(trimmed);
  };

  const handleReset = () => {
    setEmail('');
    setError(null);
    setSubmittedEmail(null);
  };

  return (
    <footer id="drop-alert" className="site-footer">
      <div className="container">
        <div className="footer-top-grid">
          {/* Left: Unified Capsule Drop-Alert Signup */}
          <div className="footer-alert-col">
            <h2 className="footer-heading">Drop Alerts</h2>
            <p className="footer-copy">
              Get restock notifications for UK 7 and UK 10 pairs plus early batch
              access for upcoming Veloce drops.
            </p>

            <form
              className="alert-form"
              onSubmit={handleSubmit}
              noValidate
              aria-label="Drop alert email signup"
            >
              <label htmlFor="drop-alert-email" className="sr-only">
                Email address for drop alerts
              </label>

              <div className="alert-capsule">
                <input
                  id="drop-alert-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="runner@domain.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  aria-invalid={Boolean(error)}
                  aria-describedby={
                    error
                      ? 'drop-alert-error'
                      : submittedEmail
                      ? 'drop-alert-success'
                      : undefined
                  }
                  className="alert-input"
                />
                <button type="submit" className="alert-submit-btn">
                  Notify Me
                </button>
              </div>

              {error && (
                <div
                  id="drop-alert-error"
                  className="alert-feedback alert-feedback--error"
                  role="alert"
                >
                  {error}
                </div>
              )}

              {submittedEmail && (
                <div
                  id="drop-alert-success"
                  className="alert-feedback alert-feedback--success"
                  role="status"
                >
                  <span>
                    Demo alert saved for <strong>{submittedEmail}</strong> —
                    local preview only (no email sent).
                  </span>
                  <button
                    type="button"
                    className="alert-reset-btn"
                    onClick={handleReset}
                  >
                    Change
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Right: Pill Navigation, Release Specs & Back to Top */}
          <div className="footer-meta-col">
            <div>
              <h3 className="footer-col-title">Explore</h3>
              <div className="footer-pill-links">
                {FOOTER_LINKS.map((link) => (
                  <a key={link.href} href={link.href} className="footer-pill">
                    {link.label}
                  </a>
                ))}
                <a href="#hero" className="footer-pill footer-pill--top">
                  Top ↑
                </a>
              </div>
            </div>

            <div className="footer-spec-grid">
              <div>
                <span className="footer-spec-label">Model</span>
                <span className="footer-spec-val">{DROP_META.product}</span>
              </div>
              <div>
                <span className="footer-spec-label">Edition</span>
                <span className="footer-spec-val">
                  {DROP_META.editionTotal}
                </span>
              </div>
              <div>
                <span className="footer-spec-label">Stack</span>
                <span className="footer-spec-val">{DROP_META.stackHeight}</span>
              </div>
              <div>
                <span className="footer-spec-label">Offset</span>
                <span className="footer-spec-val">{DROP_META.heelDrop}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Oversized Editorial Brand Lockup */}
        <div className="footer-brand-stage" aria-hidden="true">
          <span className="footer-giant-wordmark">{DROP_META.brand}</span>
          <span className="footer-giant-dot" />
        </div>

        <div className="footer-bottom">
          <span>{DROP_META.brand} Footwear Lab</span>
          <span>Veloce 01 Limited Release · {DROP_META.releaseDate}</span>
        </div>
      </div>
    </footer>
  );
};
