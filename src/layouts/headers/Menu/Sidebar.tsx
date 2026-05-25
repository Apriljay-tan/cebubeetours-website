import { Link } from "react-router-dom";
import { SITE_CONFIG } from "../../../data/siteConfig";

interface SidebarProps {
   sidebar: boolean;
   setSidebar: (offCanvas: boolean) => void;
}

const Sidebar = ({ sidebar, setSidebar }: SidebarProps) => {
   return (
      <>
         <div className={`offCanvas__info ${sidebar ? "active" : ""}`}>
            <div className="offCanvas__close-icon menu-close">
               <button onClick={() => setSidebar(false)}><i className="fa-sharp fa-regular fa-xmark"></i></button>
            </div>
            <div className="offCanvas__logo mb-30">
               <Link to="/"><img src="/assets/img/logo/logo-green.png" alt="Logo" /></Link>
            </div>
            <div className="offCanvas__side-info mb-30">
               <div className="contact-list mb-30">
                  <h4>Office Address</h4>
                  <p>{SITE_CONFIG.address}</p>
               </div>
               <div className="contact-list mb-30">
                  <h4>Phone Number</h4>
                  <p>
                    <a href={SITE_CONFIG.phoneHref} style={{ color: "inherit" }}>{SITE_CONFIG.phoneDisplay}</a>
                    <br />
                    <a href={SITE_CONFIG.phone2Href} style={{ color: "inherit" }}>{SITE_CONFIG.phone2Display}</a>
                  </p>
               </div>
               <div className="contact-list mb-30">
                  <h4>Email Address</h4>
                  <p>{SITE_CONFIG.email}</p>
                  <p>{SITE_CONFIG.website}</p>
               </div>
            </div>
            <div className="offCanvas__social-icon mt-30">
               <Link to="/"><i className="fab fa-facebook-f"></i></Link>
               <Link to="/"><i className="fab fa-twitter"></i></Link>
               <Link to="/"><i className="fab fa-google-plus-g"></i></Link>
               <Link to="/"><i className="fab fa-instagram"></i></Link>
            </div>
         </div>
         <div onClick={() => setSidebar(false)} className={`offCanvas__overly ${sidebar ? "active" : ""}`}></div>
      </>
   )
}

export default Sidebar
