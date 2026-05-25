import { useState } from "react";
import CertificateZoom from "../legitimacy/CertificateZoom";

// ─────────────────────────────────────────────────────────────────
//  ADD YOUR GUEST PHOTOS HERE
//  Place your images inside:
//    react/tourex/public/assets/img/gallery/
//  and name them:  guest-1.jpg  guest-2.jpg  guest-3.jpg … guest-20.jpg
//  (JPEG, PNG, or WebP all work — keep file names lowercase)
// ─────────────────────────────────────────────────────────────────
const GALLERY_SLOTS = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  src: `/assets/img/gallery/guest-${i + 1}.jpg`,
  alt: `Happy Guest ${i + 1} — Cebu Bohol Bee Tour`,
}));

const CameraIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="12" cy="13" r="4" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

const GalleryArea = () => {
  const [failed, setFailed] = useState<Set<number>>(new Set());
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleError = (id: number) => {
    setFailed((prev) => new Set([...prev, id]));
  };

  // Only slots that have successfully loaded images
  const loaded = GALLERY_SLOTS.filter((s) => !failed.has(s.id));

  const openPhoto = (slot: typeof GALLERY_SLOTS[0]) => {
    const idx = loaded.findIndex((s) => s.id === slot.id);
    if (idx !== -1) setActiveIndex(idx);
  };

  const goPrev = () =>
    setActiveIndex((i) => (i !== null ? (i - 1 + loaded.length) % loaded.length : null));

  const goNext = () =>
    setActiveIndex((i) => (i !== null ? (i + 1) % loaded.length : null));

  const activeSlot = activeIndex !== null ? loaded[activeIndex] : null;

  return (
    <>
      <div className="bee-gallery-section pt-80 pb-85">
        <div className="container">

          {/* Heading */}
          <div className="row justify-content-center">
            <div className="col-lg-7">
              <div className="text-center mb-50">
                <h5 className="tg-section-su-subtitle su-subtitle-2 mb-15 wow fadeInUp" data-wow-delay=".3s">
                  Smiles, Adventures &amp; Memories
                </h5>
                <h2 className="tg-section-su-title text-capitalize wow fadeInUp mb-15" data-wow-delay=".4s">
                  Happy Guests Gallery
                </h2>
                <p className="wow fadeInUp" data-wow-delay=".5s">
                  Real moments from our tours — captured with joy by our guests and team. Your adventure could be next!
                </p>
              </div>
            </div>
          </div>

          {/* Grid */}
          <div className="bee-gallery-grid">
            {GALLERY_SLOTS.map((slot) => {
              const isEmpty = failed.has(slot.id);
              return (
                <div
                  key={slot.id}
                  className={`bee-gallery-item${isEmpty ? " bee-gallery-item--empty" : ""}`}
                  onClick={() => !isEmpty && openPhoto(slot)}
                  role={isEmpty ? undefined : "button"}
                  tabIndex={isEmpty ? undefined : 0}
                  onKeyDown={(e) => e.key === "Enter" && !isEmpty && openPhoto(slot)}
                  aria-label={isEmpty ? undefined : `View ${slot.alt}`}
                >
                  {isEmpty ? (
                    <div className="bee-gallery-placeholder">
                      <CameraIcon />
                      <span>Photo Coming Soon</span>
                    </div>
                  ) : (
                    <>
                      <img
                        src={slot.src}
                        alt={slot.alt}
                        loading="lazy"
                        onError={() => handleError(slot.id)}
                      />
                      <div className="bee-gallery-overlay">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </div>

      {/* Zoom viewer */}
      {activeSlot && (
        <CertificateZoom
          src={activeSlot.src}
          alt={activeSlot.alt}
          onClose={() => setActiveIndex(null)}
          onPrev={loaded.length > 1 ? goPrev : undefined}
          onNext={loaded.length > 1 ? goNext : undefined}
          label={loaded.length > 1 ? `${activeIndex! + 1} / ${loaded.length}` : undefined}
        />
      )}
    </>
  );
};

export default GalleryArea;
