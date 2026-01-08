import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/layout/Navbar";
import { Hero } from "./components/sections/Hero";
import { Problem } from "./components/sections/Problem";
import { Solution } from "./components/sections/Solution";
import { Features } from "./components/sections/Features";
import { Investment } from "./components/sections/Investment";
import { Mentorship } from "./components/sections/Mentorship";
import { CivicAdoption } from "./components/sections/CivicAdoption";
import { DeveloperSection } from "./components/sections/DeveloperSection";
import { Footer } from "./components/layout/Footer";
import { PrivacyPolicy } from "./components/pages/PrivacyPolicy";
import { TermsOfService } from "./components/pages/TermsOfService";

function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <div className="bg-obsidian min-h-screen text-white overflow-hidden">
              <Navbar />
              <Hero />
              <Problem id="vision" />
              <Solution id="solution" />
              <Features id="features" />
              {/* <DeveloperSection id="development" /> */}
              <Mentorship id="mentors" />
              {/* <CivicAdoption id="adoption" /> */}
              {/* <Investment id="invest" /> */}
              <Footer />
            </div>
          }
        />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
      </Routes>
    </Router>
  );
}

export default App;
