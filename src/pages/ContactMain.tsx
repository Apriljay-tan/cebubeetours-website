import Contact from "../components/contact"
import SEO from "../components/SEO"
import Wrapper from "../layouts/Wrapper"

const ContactMain = () => {
   return (
      <Wrapper>
         <SEO pageTitle={'Travel Inquiry'} />
         <Contact />
      </Wrapper>
   )
}

export default ContactMain
