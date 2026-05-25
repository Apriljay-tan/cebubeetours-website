import HeaderOne from "../../../layouts/headers/HeaderOne";
import FooterOne from "../../../layouts/footers/FooterOne";
import BreadCrumb from "../../common/BreadCrumb";
import TravelPackagesArea from "./TravelPackagesArea";

const TravelPackages = () => {
  return (
    <>
      <HeaderOne />
      <main>
        <BreadCrumb title="Travel Packages" sub_title="Travel Packages" />
        <TravelPackagesArea />
      </main>
      <FooterOne />
    </>
  );
};

export default TravelPackages;
