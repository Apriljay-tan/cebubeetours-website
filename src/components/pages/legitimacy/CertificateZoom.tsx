import { useState, useRef, useEffect, useCallback } from "react";

interface Props {
  src: string;
  alt: string;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  label?: string;
}

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 5;
const ZOOM_STEP = 0.3;

const clamp = (v: number) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, v));

const CertificateZoom = ({ src, alt, onClose, onPrev, onNext, label }: Props) => {
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const offsetStart = useRef({ x: 0, y: 0 });

  const resetView = useCallback(() => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  }, []);

  // Reset view when image changes (gallery navigation)
  useEffect(() => { resetView(); }, [src, resetView]);

  // Body scroll lock
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { onClose(); return; }
      if (e.key === "+" || e.key === "=") setZoom(z => clamp(z + ZOOM_STEP));
      if (e.key === "-") setZoom(z => clamp(z - ZOOM_STEP));
      if (e.key === "0") resetView();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
      if (e.key === "ArrowRight" && onNext) onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, resetView, onPrev, onNext]);

  const onWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    setZoom(z => clamp(z + (e.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP)));
  };

  const onMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
    offsetStart.current = { ...offset };
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!dragging) return;
    setOffset({
      x: offsetStart.current.x + (e.clientX - dragStart.current.x),
      y: offsetStart.current.y + (e.clientY - dragStart.current.y),
    });
  };

  const stopDrag = () => setDragging(false);

  const onDblClick = () => (zoom < 2 ? setZoom(2) : resetView());

  return (
    <div className="bee-cert-backdrop" onClick={onClose} role="dialog" aria-modal aria-label="Image viewer">
      {/* Toolbar */}
      <div className="bee-cert-toolbar" onClick={e => e.stopPropagation()}>
        {label && <span className="bee-cert-label">{label}</span>}
        <button className="bee-cert-tool-btn" onClick={() => setZoom(z => clamp(z - ZOOM_STEP))} title="Zoom out (-)">−</button>
        <span className="bee-cert-zoom-pct">{Math.round(zoom * 100)}%</span>
        <button className="bee-cert-tool-btn" onClick={() => setZoom(z => clamp(z + ZOOM_STEP))} title="Zoom in (+)">+</button>
        <button className="bee-cert-tool-btn bee-cert-tool-btn--fit" onClick={resetView} title="Reset view (0)">Fit</button>
        <button className="bee-cert-tool-btn bee-cert-tool-btn--close" onClick={onClose} title="Close (Esc)">✕</button>
      </div>

      {/* Hint */}
      <p className="bee-cert-hint">
        Scroll to zoom · Drag to pan · Double-click to zoom in
        {(onPrev || onNext) && " · Arrow keys to navigate"}
      </p>

      {/* Prev arrow */}
      {onPrev && (
        <button className="bee-cert-nav bee-cert-nav--prev" onClick={e => { e.stopPropagation(); onPrev(); }} aria-label="Previous photo">
          ‹
        </button>
      )}

      {/* Next arrow */}
      {onNext && (
        <button className="bee-cert-nav bee-cert-nav--next" onClick={e => { e.stopPropagation(); onNext(); }} aria-label="Next photo">
          ›
        </button>
      )}

      {/* Image viewport */}
      <div
        className="bee-cert-viewport"
        onClick={e => e.stopPropagation()}
        onWheel={onWheel}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        onDoubleClick={onDblClick}
        style={{ cursor: dragging ? "grabbing" : "grab" }}
      >
        <img
          src={src}
          alt={alt}
          className="bee-cert-img"
          draggable={false}
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
            transition: dragging ? "none" : "transform 0.18s ease",
          }}
        />
      </div>
    </div>
  );
};

export default CertificateZoom;
