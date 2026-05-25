import { Link } from "react-router-dom";
import ContactForm from "../forms/ContactForm";
import { SITE_CONFIG } from "../../data/siteConfig";

const ContactArea = () => {
  return (
    <div className="tg-contact-area pt-130 p-relative z-index-1 pb-100">
      <img className="tg-team-shape-2 d-none d-md-block" src="/assets/img/banner/banner-2/shape.png" alt="" />
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-5">
            <div className="tg-team-details-contant tg-contact-info-wrap mb-30">
              <h6 className="mb-15">Travel Inquiry Details:</h6>
              <p className="mb-25">
                Send us your preferred package, travel date, and guest details. Our team will
                get back to you with a clear itinerary and rate options.
              </p>
              <div className="tg-team-details-contact-info mb-35">
                <div className="tg-team-details-contact">
                  <div className="item">
                    <span>Phone :</span>
                    <span>
                      <Link to={SITE_CONFIG.phoneHref}>{SITE_CONFIG.phoneDisplay}</Link>
                      <br />
                      <Link to={SITE_CONFIG.phone2Href}>{SITE_CONFIG.phone2Display}</Link>
                    </span>
                  </div>
                  <div className="item">
                    <span>Website :</span>
                    <Link to="#">{SITE_CONFIG.website}</Link>
                  </div>
                  <div className="item">
                    <span>E-mail :</span>
                    <Link to={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</Link>
                  </div>
                  <div className="item">
                    <span>Address :</span>
                    <span>{SITE_CONFIG.address}</span>
                  </div>
                </div>
              </div>
              <div className="tg-contact-map h-100">
                <iframe
                  src={SITE_CONFIG.mapEmbedUrl}
                  width="600"
                  height="450"
                  style={{ border: "0" }}
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
          <div className="col-lg-7">
            <div className="tg-contact-content-wrap ml-40 mb-30">
              <h3 className="tg-contact-title mb-15">Tell Us About Your Trip Plan</h3>
              <p className="mb-30">
                Fill out the inquiry form and we&apos;ll send package details and availability.
              </p>
              <div className="tg-contact-form tg-tour-about-review-form">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactArea;
