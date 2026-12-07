import React, { useRef, useState } from 'react';
import { CAMERA_ANGLES, type CameraAngle, type Colorway } from '../data/veloce';

interface VeloceShoeVisualProps {
  colorway: Colorway;
  variant?: 'hero' | 'stage';
  cameraAngle?: CameraAngle;
  onSelectAngle?: (angle: CameraAngle) => void;
}

export const VeloceShoeVisual: React.FC<VeloceShoeVisualProps> = ({
  colorway,
  variant = 'stage',
  cameraAngle: controlledAngle,
  onSelectAngle,
}) => {
  const [internalAngle, setInternalAngle] = useState<CameraAngle>('lateral');
  const activeAngle = controlledAngle ?? internalAngle;
  const setAngle = onSelectAngle ?? setInternalAngle;

  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      rx: Number((-py * 10).toFixed(2)),
      ry: Number((px * 12).toFixed(2)),
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, active: false });
  };

  const currentIdx = CAMERA_ANGLES.findIndex((a) => a.id === activeAngle);
  const activeMeta = CAMERA_ANGLES[currentIdx] ?? CAMERA_ANGLES[0];

  const stepAngle = (delta: number) => {
    const nextIdx =
      (currentIdx + delta + CAMERA_ANGLES.length) % CAMERA_ANGLES.length;
    setAngle(CAMERA_ANGLES[nextIdx].id);
  };

  return (
    <div
      ref={stageRef}
      className={`shoe-3d-stage shoe-3d-stage--${variant} ${
        tilt.active ? 'shoe-3d-stage--tilting' : ''
      }`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        {
          '--rx': `${tilt.rx}deg`,
          '--ry': `${tilt.ry}deg`,
          '--shadow-x': `${-tilt.ry * 1.4}px`,
        } as React.CSSProperties
      }
    >
      <div key={`${colorway.id}-${activeAngle}`} className="shoe-3d-card">
        <img
          src={colorway.angles[activeAngle]}
          alt={`${colorway.imageAlt} — ${activeMeta.label} camera view`}
          className="shoe-3d-card__img"
          loading={variant === 'hero' ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
        />
        <div className="shoe-3d-card__glare" aria-hidden="true" />

        {/* Overlaid Camera Angle HUD & Prev/Next Controls */}
        <div className="shoe-cam-top">
          <span className="shoe-cam-badge">
            {activeMeta.code} / 0{CAMERA_ANGLES.length} · {activeMeta.label}
          </span>
          <div className="shoe-cam-arrows">
            <button
              type="button"
              className="shoe-cam-arrow-btn"
              aria-label="Previous camera angle"
              onClick={() => stepAngle(-1)}
            >
              ‹
            </button>
            <button
              type="button"
              className="shoe-cam-arrow-btn"
              aria-label="Next camera angle"
              onClick={() => stepAngle(1)}
            >
              ›
            </button>
          </div>
        </div>

        {/* Overlaid Camera Angle Thumbnail Strip */}
        <div
          className="shoe-cam-strip"
          role="group"
          aria-label="Shoe camera angles"
        >
          {CAMERA_ANGLES.map((ang) => {
            const isActive = ang.id === activeAngle;
            return (
              <button
                key={ang.id}
                type="button"
                aria-pressed={isActive}
                className={`shoe-cam-thumb-btn ${
                  isActive ? 'shoe-cam-thumb-btn--active' : ''
                }`}
                onClick={() => setAngle(ang.id)}
              >
                <span className="shoe-cam-thumb-img" aria-hidden="true">
                  <img src={colorway.angles[ang.id]} alt="" />
                </span>
                <span className="shoe-cam-thumb-label">{ang.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
