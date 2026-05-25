import { Route, BrowserRouter as Router, Routes, Navigate } from "react-router-dom";
import HomeOneMain from "../pages/HomeOneMain";
import AboutMain from "../pages/AboutMain";
import ContactMain from "../pages/ContactMain";
import TravelPackagesMain from "../pages/TravelPackagesMain";
import GalleryMain from "../pages/GalleryMain";
import LegitimacyMain from "../pages/LegitimacyMain";

const AppNavigation = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomeOneMain />} />
        <Route path="/travel-packages" element={<TravelPackagesMain />} />
        <Route path="/about" element={<AboutMain />} />
        <Route path="/contact" element={<ContactMain />} />
        <Route path="/gallery" element={<GalleryMain />} />
        <Route path="/legitimacy" element={<LegitimacyMain />} />
        <Route path="/tour-grid-1" element={<Navigate to="/travel-packages" replace />} />
        <Route path="/tour-grid-2" element={<Navigate to="/travel-packages" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default AppNavigation;
