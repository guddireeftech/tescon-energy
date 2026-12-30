import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { ScrollToTop, SiteFooter, SiteHeader } from "./components/Layout.jsx";
import HomePage from "./pages/HomePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ServicesPage from "./pages/ServicesPage.jsx";
import AshHandlingPage from "./pages/AshHandlingPage.jsx";
import SystemDetailPage from "./pages/SystemDetailPage.jsx";
import ManufacturingPage from "./pages/ManufacturingPage.jsx";
import ClientsPage from "./pages/ClientsPage.jsx";
import GalleryPage from "./pages/GalleryPage.jsx";
import QualityPage from "./pages/QualityPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import SparesPage from "./pages/SparesPage.jsx";

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <SiteHeader />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/ash-handling" element={<AshHandlingPage />} />
        <Route path="/ash-handling/:slug" element={<SystemDetailPage />} />
        <Route path="/manufacturing" element={<ManufacturingPage />} />
        <Route path="/spares" element={<SparesPage />} />
        <Route path="/clients" element={<ClientsPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/quality" element={<QualityPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <SiteFooter />
    </HashRouter>
  );
}
