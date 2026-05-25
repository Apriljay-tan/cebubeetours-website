import HeaderOne from "../../../layouts/headers/HeaderOne";
import FooterOne from "../../../layouts/footers/FooterOne";
import BreadCrumb from "../../common/BreadCrumb";
import LegitimacyArea from "./LegitimacyArea";

const Legitimacy = () => {
  return (
    <>
      <HeaderOne />
      <main>
        <BreadCrumb title="Legitimacy Corner" sub_title="Legitimacy Corner" />
        <LegitimacyArea />
      </main>
      <FooterOne />
    </>
  );
};

export default Legitimacy;
