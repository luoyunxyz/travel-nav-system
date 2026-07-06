import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import Attractions from "@/pages/Attractions";
import AttractionDetail from "@/pages/AttractionDetail";
import Cities from "@/pages/Cities";
import CityDetail from "@/pages/CityDetail";
import RoutePlanner from "@/pages/RoutePlanner";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/attractions" element={<Attractions />} />
            <Route path="/attractions/:id" element={<AttractionDetail />} />
            <Route path="/cities" element={<Cities />} />
            <Route path="/cities/:id" element={<CityDetail />} />
            <Route path="/route-planner" element={<RoutePlanner />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}