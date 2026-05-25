import { Link } from "react-router-dom";
import { SITE_CONFIG } from "../../data/siteConfig";

const FooterOne = () => {
  return (
    <footer>
      <div
        className="tg-footer-area tg-footer-su-wrapper tg-footer-space include-bg"
        style={{ backgroundImage: `url(/assets/img/footer/footer.jpg)` }}
      >
        <div className="container">
          <div className="tg-footer-top mb-45">
            <div className="row">
              <div className="col-xl-3 col-lg-3 col-md-6 col-sm-6">
                <div className="tg-footer-widget mb-40">
                  <div className="tg-footer-logo mb-20">
                    <Link to="/">
                      <img src="/assets/img/logo/logo-white.png" alt={SITE_CONFIG.companyName} />
                    </Link>
                  </div>
                  <p className="mb-20">
                    {SITE_CONFIG.companyName} offers hassle-free joiner and private tours for Cebu,
                    Bohol, Oslob, Moalboal, and Cebu City.
                  </p>
                  <div className="tg-footer-form mb-30">
                    <form onSubmit={(e) => e.preventDefault()}>
                      <input type="email" placeholder="Enter your email" />
                      <button className="tg-footer-form-btn" type="submit">
                        <svg width="22" height="17" viewBox="0 0 22 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M1.52514 8.47486H20.4749M20.4749 8.47486L13.5 1.5M20.4749 8.47486L13.5 15.4497" stroke="white" strokeWidth="1.77778" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </form>
                  </div>
                  <div className="tg-footer-social">
                    <Link to="#"><i className="fa-brands fa-facebook-f"></i></Link>
                    <Link to="#"><i className="fa-brands fa-twitter"></i></Link>
                    <Link to="#"><i className="fa-brands fa-instagram"></i></Link>
                    <Link to="#"><i className="fa-brands fa-pinterest-p"></i></Link>
                    <Link to="#"><i className="fa-brands fa-youtube"></i></Link>
                  </div>
                </div>
              </div>

              <div className="col-xl-3 col-lg-3 col-md-6 col-sm-6">
                <div className="tg-footer-widget tg-footer-link ml-80 mb-40">
                  <h3 className="tg-footer-widget-title mb-25">Quick Links</h3>
                  <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/travel-packages">Travel Packages</Link></li>
                    <li><Link to="/about">About Us</Link></li>
                    <li><Link to="/contact">Contact Us</Link></li>
                  </ul>
                </div>
              </div>

              <div className="col-xl-3 col-lg-3 col-md-6 col-sm-6">
                <div className="tg-footer-widget tg-footer-link mb-40">
                  <h3 className="tg-footer-widget-title mb-25">Package Types</h3>
                  <ul>
                    <li><Link to="/travel-packages?type=joiner">Joiner Packages</Link></li>
                    <li><Link to="/travel-packages?type=private">Private Packages</Link></li>
                    <li><Link to="/travel-packages">Cebu Tours</Link></li>
                    <li><Link to="/travel-packages">Bohol Tours</Link></li>
                    <li><Link to="/contact">Custom Inquiry</Link></li>
                  </ul>
                </div>
              </div>

              <div className="col-xl-3 col-lg-3 col-md-6 col-sm-6">
                <div className="tg-footer-widget tg-footer-info mb-40">
                  <h3 className="tg-footer-widget-title mb-25">Information</h3>
                  <ul>
                    <li>
                      <Link className="d-flex" to="https://www.google.com/maps/place/Cebu+City,+Cebu">
                        <span className="mr-15">
                          <svg width="20" height="24" viewBox="0 0 20 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M19.0013 10.0608C19.0013 16.8486 10.3346 22.6668 10.3346 22.6668C10.3346 22.6668 1.66797 16.8486 1.66797 10.0608C1.66797 7.74615 2.58106 5.52634 4.20638 3.88965C5.83169 2.25297 8.03609 1.3335 10.3346 1.3335C12.6332 1.3335 14.8376 2.25297 16.4629 3.88965C18.0882 5.52634 19.0013 7.74615 19.0013 10.0608Z" stroke="white" strokeWidth="1.73333" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M10.3346 12.9699C11.9301 12.9699 13.2235 11.6674 13.2235 10.0608C13.2235 8.45412 11.9301 7.15168 10.3346 7.15168C8.73915 7.15168 7.44575 8.45412 7.44575 10.0608C7.44575 11.6674 8.73915 12.9699 10.3346 12.9699Z" stroke="white" strokeWidth="1.73333" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                        {SITE_CONFIG.address}
                      </Link>
                    </li>
                    <li>
                      <Link className="d-flex align-items-start" to={SITE_CONFIG.phoneHref}>
                        <span className="mr-15" style={{ marginTop: "2px" }}>
                          <i className="fa-sharp text-white fa-solid fa-phone"></i>
                        </span>
                        <span>
                          {SITE_CONFIG.phoneDisplay}
                          <br />
                          <Link to={SITE_CONFIG.phone2Href} style={{ color: "inherit" }}>
                            {SITE_CONFIG.phone2Display}
                          </Link>
                        </span>
                      </Link>
                    </li>
                    <li className="d-flex">
                      <span className="mr-15">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M11.9987 5.60006V12.0001L16.2654 14.1334M22.6654 12.0002C22.6654 17.8912 17.8897 22.6668 11.9987 22.6668C6.10766 22.6668 1.33203 17.8912 1.33203 12.0002C1.33203 6.10912 6.10766 1.3335 11.9987 1.3335C17.8897 1.3335 22.6654 6.10912 22.6654 12.0002Z" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <p className="mb-0">
                        Mon - Sun: 8 am - 8 pm,
                        <br />
                        Quick response for all inquiries
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="tg-footer-copyright text-center">
          <span>
            © {new Date().getFullYear()} <Link to="#">{SITE_CONFIG.companyName}</Link> | All Rights Reserved
          </span>
          <ul> <a href="https://www.syntrixph.com" target="_blank" rel="noopener noreferrer">Website Developed bySyntrix PH</a> </ul>
        </div>
      </div>
    </footer>
  );
};

export default FooterOne;
