import SEO from "../components/SEO";
import TravelPackages from "../components/pages/travel-packages";
import Wrapper from "../layouts/Wrapper";

const TravelPackagesMain = () => {
  return (
    <Wrapper>
      <SEO pageTitle={"Travel Packages"} />
      <TravelPackages />
    </Wrapper>
  );
};

export default TravelPackagesMain;
