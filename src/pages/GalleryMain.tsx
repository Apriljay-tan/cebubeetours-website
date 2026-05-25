import Gallery from "../components/pages/gallery";
import SEO from "../components/SEO";
import Wrapper from "../layouts/Wrapper";

const GalleryMain = () => {
  return (
    <Wrapper>
      <SEO pageTitle={"Happy Guests Gallery — Cebu Bohol Bee Tour"} />
      <Gallery />
    </Wrapper>
  );
};

export default GalleryMain;
