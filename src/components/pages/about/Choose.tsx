import type { JSX } from "react";
import Choose6 from "../../../svg/home-one/Choose6";
import Choose7 from "../../../svg/home-one/Choose7";
import Choose8 from "../../../svg/home-one/Choose8";

interface DataType {
   id: number;
   icon: JSX.Element;
   title: string;
   desc: string;
}

const choose_data: DataType[] = [
   {
      id: 1,
      icon: (<><Choose6 /></>),
      title: "Flexible Tour Options",
      desc: "Choose from joiner or private setups based on your schedule and budget.",
   },
   {
      id: 2,
      icon: (<><Choose7 /></>),
      title: "Memorable Local Experiences",
      desc: "Enjoy must-visit Cebu and Bohol spots with practical local guidance.",
   },
   {
      id: 3,
      icon: (<><Choose8 /></>),
      title: "Responsive Support",
      desc: "Get quick assistance before departure and while you are on tour.",
   },
];

const Choose = () => {
   return (
      <div className="tg-chose-area tg-grey-bg pt-140 pb-70 p-relative z-index-1">
         <img className="tg-chose-6-shape d-none d-md-block" src="/assets/img/banner/banner-2/shape.png" alt="" />
         <div className="container">
            <div className="row justify-content-center">
               <div className="col-xl-6 col-lg-7 col-md-9">
                  <div className="tg-chose-section-title text-center mb-35">
                     <h5 className="tg-section-subtitle mb-15 wow fadeInUp" data-wow-delay=".3s" data-wow-duration=".1s">What we do</h5>
                     <h2 className="mb-15 text-capitalize wow fadeInUp" data-wow-delay=".4s" data-wow-duration=".9s">We Organize Cebu &amp; Bohol Tours End-To-End</h2>
                     <p className="text-capitalize wow fadeInUp mb-35" data-wow-delay=".5s" data-wow-duration=".9s">
                        From destination planning to day-tour coordination, we keep your trip simple
                        and enjoyable.
                     </p>
                  </div>
               </div>
            </div>
            <div className="row">
               {choose_data.map((item) => (
                  <div key={item.id} className="col-lg-4 col-md-6">
                     <div className="tg-chose-6-wrap mb-30">
                        <span className="icon mb-20">{item.icon}</span>
                        <h4 className="tg-chose-6-title mb-15">{item.title}</h4>
                        <p>{item.desc}</p>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </div>
   )
}

export default Choose
