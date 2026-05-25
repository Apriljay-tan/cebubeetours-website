import { Link } from "react-router-dom";
import { getPackageCardRateLabel, travelPackages } from "../../../data/travelPackagesData";

const FALLBACK_IMAGE = "/assets/img/tour-packages/1.jpg";

const Listing = () => {
  const featuredPackages = travelPackages
    .filter((item) => item.featured || item.bestSeller)
    .slice(0, 4);

  return (
    <div className="tg-listing-area tg-grey-bg-2 pt-120 pb-80 p-relative">
      <img className="tg-listing-su-shape d-none d-xl-block" src="/assets/img/listing/su/shape-2.png" alt="" />
      <img className="tg-listing-su-shape-2 d-none d-xxl-block" src="/assets/img/listing/su/shape-1.png" alt="" />

      <div className="container">
        {/* Section heading */}
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="tg-listing-section-title-wrap text-center mb-45">
              <h5
                className="tg-section-su-subtitle su-subtitle-2 mb-15 wow fadeInUp"
                data-wow-delay=".4s"
                data-wow-duration=".9s"
              >
                Popular Cebu &amp; Bohol Packages
              </h5>
              <h2
                className="tg-section-su-title text-capitalize wow fadeInUp mb-15"
                data-wow-delay=".5s"
                data-wow-duration=".9s"
              >
                Featured Bee Tour Packages
              </h2>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="bee-home-pkg-grid">
          {featuredPackages.map((item) => (
            <div key={item.id} className="bee-pkg-card bee-home-pkg-card">
              {/* Image */}
              <div className="bee-pkg-thumb">
                <img
                  src={item.thumb}
                  alt={item.title}
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = FALLBACK_IMAGE;
                  }}
                />
                {item.bestSeller && (
                  <span className="bee-pkg-badge bee-pkg-badge--seller">Best Seller</span>
                )}
                {!item.bestSeller && item.featured && (
                  <span className="bee-pkg-badge">Featured</span>
                )}
                <div className="bee-pkg-hover-layer">Explore Package</div>
              </div>

              {/* Body */}
              <div className="bee-pkg-body">
                <h4 className="bee-pkg-title">
                  <Link
                    to={`/travel-packages?package=${item.slug}`}
                    className="bee-home-card-link"
                  >
                    {item.title}
                  </Link>
                </h4>
                <p className="bee-pkg-dest">
                  <svg width="10" height="12" viewBox="0 0 13 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12.3329 6.7071C12.3329 11.2324 6.55512 15.1111 6.55512 15.1111C6.55512 15.1111 0.777344 11.2324 0.777344 6.7071C0.777344 5.16402 1.38607 3.68414 2.46962 2.59302C3.55316 1.5019 5.02276 0.888916 6.55512 0.888916C8.08748 0.888916 9.55708 1.5019 10.6406 2.59302C11.7242 3.68414 12.3329 5.16402 12.3329 6.7071Z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M6.55512 8.64649C7.61878 8.64649 8.48105 7.7782 8.48105 6.7071C8.48105 5.636 7.61878 4.7677 6.55512 4.7677C5.49146 4.7677 4.6292 5.636 4.6292 6.7071C4.6292 7.7782 5.49146 8.64649 6.55512 8.64649Z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  {item.destination}
                </p>
              </div>

              {/* Footer */}
              <div className="bee-pkg-footer">
                <div className="bee-pkg-price">{getPackageCardRateLabel(item)}</div>
                <span className="bee-pkg-duration-tag">{item.duration}</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <Link
            to="/travel-packages"
            className="tg-btn tg-btn-transparent tg-btn-su-transparent"
          >
            VIEW PACKAGES
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Listing;
