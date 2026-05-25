import HeaderOne from "../../../layouts/headers/HeaderOne";
import FooterOne from "../../../layouts/footers/FooterOne";
import BreadCrumb from "../../common/BreadCrumb";
import GalleryArea from "./GalleryArea";

const Gallery = () => {
  return (
    <>
      <HeaderOne />
      <main>
        <BreadCrumb title="Happy Guests Gallery" sub_title="Gallery" />
        <GalleryArea />
      </main>
      <FooterOne />
    </>
  );
};

export default Gallery;
