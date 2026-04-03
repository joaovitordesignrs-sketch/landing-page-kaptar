import { useEffect } from "react";
import TagManager from "react-gtm-module";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "@/app/pages/LandingPage";
import AdminDashboard from "@/app/pages/AdminDashboard";
import ThankYou from "@/app/pages/ThankYou";

// Substitua "GTM-XXXXXX" pelo seu ID real do Google Tag Manager
const GTM_ID = "GTM-P5G693XJ";

export default function App() {
  useEffect(() => {
    TagManager.initialize({ gtmId: GTM_ID });
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/leadscapturados" element={<AdminDashboard />} />
        <Route path="/obrigado" element={<ThankYou />} />
      </Routes>
    </BrowserRouter>
  );
}