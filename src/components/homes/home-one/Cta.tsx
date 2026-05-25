import { Link } from "react-router-dom";

const Cta = () => {
   return (
      <div className="tg-cta-area tg-cta-su-wrapper tg-cta-space z-index-9 p-relative">
         <div className="container">
            <div className="row">
               <div className="col-12">
                  <div className="tg-cta-wrap include-bg" style={{ backgroundImage: `url(/assets/img/cta/banner.jpg)` }}>
                     <div className="row align-items-end">
                        <div className="col-lg-3 d-none d-lg-block">
                           <div className="tg-cta-thumb pt-50 ml-60">
                              <img src="/assets/img/cta/phone.png" alt="" />
                           </div>
                        </div>
                        <div className="col-lg-5 col-md-6">
                           <div className="tg-cta-content">
                              <h5 className="tg-section-subtitle text-white mb-10">Need a Custom Tour?</h5>
                              <h2 className="mb-15 tg-cta-title text-white text-capitalize">Let&apos;s Plan Your Cebu or Bohol Trip</h2>
                           </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                           <div className="tg-cta-apps">
                              <Link className="mb-20 d-inline-block mr-5 tg-btn" to="/travel-packages">View Packages</Link>
                              <Link className="mb-20 d-inline-block tg-btn tg-btn-transparent" to="/contact">Inquire Now</Link>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   )
}

export default Cta
