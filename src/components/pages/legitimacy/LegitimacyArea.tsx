import { useState } from "react";
import { Link } from "react-router-dom";
import { SITE_CONFIG } from "../../../data/siteConfig";
import CertificateZoom from "./CertificateZoom";

const checks = [
  "Duly registered tour operator in Cebu, Philippines",
  "Years of serving local and international guests",
  "Fully guided tours with licensed local guides",
  "Transparent pricing — no hidden charges",
  "Operating alongside accredited tourism partners",
];

const CERT_SRC = "/assets/img/tour-packages/certificates.png";
const CERT_ALT = "Cebu Bohol Bee Tour — Official Certificates and Business Registration";

const LegitimacyArea = () => {
  const [zoomOpen, setZoomOpen] = useState(false);

  return (
    <>
    <div className="bee-legit-section pt-80 pb-85">
      <div className="container">

        {/* Heading */}
        <div className="row justify-content-center">
          <div className="col-lg-7">
            <div className="text-center mb-55">
              <h5 className="tg-section-su-subtitle su-subtitle-2 mb-15 wow fadeInUp" data-wow-delay=".3s">
                Verified &amp; Trusted
              </h5>
              <h2 className="tg-section-su-title text-capitalize wow fadeInUp mb-15" data-wow-delay=".4s">
                Our Legitimacy Corner
              </h2>
              <p className="wow fadeInUp" data-wow-delay=".5s">
                We operate with full transparency. Here are our official credentials and
                registrations so you can book with complete confidence.
              </p>
            </div>
          </div>
        </div>

        <div className="row align-items-start justify-content-center g-4">

          {/* Certificate image */}
          <div className="col-lg-7">
            <div className="bee-legit-cert-card wow fadeInLeft" data-wow-delay=".4s">
              <div className="bee-legit-cert-label">Official Certificates &amp; Documents</div>
              <div className="bee-legit-cert-img-wrap" onClick={() => setZoomOpen(true)} title="Click to zoom">
                <img src={CERT_SRC} alt={CERT_ALT} className="bee-legit-cert-img" />
                <div className="bee-legit-cert-zoom-hint">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                    <line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
                  </svg>
                  Click to zoom
                </div>
              </div>
            </div>
          </div>

          {/* Info panel */}
          <div className="col-lg-5">
            <div className="bee-legit-info wow fadeInRight" data-wow-delay=".5s">

              <div className="bee-legit-info-header">
                <div className="bee-legit-badge">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Cebu Bohol Bee Tour
                </div>
                <h3 className="bee-legit-info-title">
                  Why trust us?
                </h3>
                <p className="bee-legit-info-desc">
                  {SITE_CONFIG.companyName} is a legitimate and professional tour operator
                  based in Lapu-Lapu City, Cebu. We take pride in providing safe,
                  affordable, and memorable tours for every guest.
                </p>
              </div>

              <ul className="bee-legit-checklist">
                {checks.map((text) => (
                  <li key={text}>
                    <span className="bee-legit-check-icon">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    {text}
                  </li>
                ))}
              </ul>

              <div className="bee-legit-contact">
                <p className="bee-legit-contact-label">Have questions about our credentials?</p>
                <div className="d-flex gap-3 flex-wrap">
                  <Link to="/contact" className="tg-btn">
                    Contact Us
                  </Link>
                  <Link to={SITE_CONFIG.phoneHref} className="tg-btn tg-btn-transparent">
                    {SITE_CONFIG.phoneDisplay}
                  </Link>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>

    {zoomOpen && (
      <CertificateZoom src={CERT_SRC} alt={CERT_ALT} onClose={() => setZoomOpen(false)} />
    )}
    </>
  );
};

export default LegitimacyArea;
