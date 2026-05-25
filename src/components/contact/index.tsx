import FooterOne from "../../layouts/footers/FooterOne"
import HeaderOne from "../../layouts/headers/HeaderOne"
import BreadCrumb from "../common/BreadCrumb"
import ContactArea from "./ContactArea"

const Contact = () => {
   return (
      <>
         <HeaderOne />
         <main>
            <BreadCrumb title="Travel Inquiry" sub_title="Contact" />
            <ContactArea />
         </main>
         <FooterOne />
      </>
   )
}

export default Contact
