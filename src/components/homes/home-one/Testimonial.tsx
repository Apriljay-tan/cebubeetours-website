import { Link } from "react-router-dom";

const IMAGES = [
  "/assets/img/listing/listing-1.jpg",
  "/assets/img/listing/listing-2.jpg",
  "/assets/img/listing/listing-3.jpg",
  "/assets/img/listing/listing-4.jpg",
  "/assets/img/listing/listing-5.jpg",
  "/assets/img/listing/listing-6.jpg",
  "/assets/img/listing/listing-7.jpg",
  "/assets/img/listing/listing-8.jpg",
  "/assets/img/ads/destination-1.jpg",
  "/assets/img/ads/destination-2.jpg",
  "/assets/img/ads/destination-3.jpg",
];

// Duplicate for seamless loop
const STRIP = [...IMAGES, ...IMAGES];

const Testimonial = () => {
  return (
    <section className="bee-attract-section">
      {/* Auto-scrolling image strip */}
      <div className="bee-attract-strip-wrap">
        <div className="bee-attract-strip">
          {STRIP.map((src, i) => (
            <div key={i} className="bee-attract-frame">
              <img src={src} alt="" loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      {/* Dark gradient overlay */}
      <div className="bee-attract-overlay" />

      {/* Text content */}
      <div className="bee-attract-content">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-7 col-lg-9 text-center">
              <p className="bee-attract-eyebrow">Cebu · Bohol · Oslob · Moalboal</p>
              <h2 className="bee-attract-title">
                Stunning Destinations.<br />Memories That Last a Lifetime.
              </h2>
              <p className="bee-attract-sub">
                From swimming with whale sharks in Oslob to the turquoise shores of Sumilon Island —
                every tour we offer is a hand-crafted experience built for your comfort and adventure.
              </p>
              <div className="d-flex justify-content-center flex-wrap gap-3 mt-35">
                <Link to="/travel-packages" className="bee-attract-btn bee-attract-btn--primary">
                  View All Packages
                </Link>
                <Link to="/contact" className="bee-attract-btn bee-attract-btn--outline">
                  Inquire Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
