import FooterOne from "../../../layouts/footers/FooterOne"
import HeaderOne from "../../../layouts/headers/HeaderOne"
import BreadCrumb from "../../common/BreadCrumb"
import AboutArea from "./AboutArea"
import Choose from "./Choose"
import Cta from "./Cta"

const About = () => {
   return (
      <>
         <HeaderOne />
         <main>
            <BreadCrumb title="About Cebu Bohol Bee Tour" sub_title="About" />
            <AboutArea />
            <Choose />
            <Cta />
         </main>
         <FooterOne />
      </>
   )
}

export default About
