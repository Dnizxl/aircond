import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import Header from "./components/Header.jsx";

import Booking from "./pages/Booking.jsx";
import Home from "./pages/Home.jsx";
import Services from "./pages/Services.jsx";

import {BrowserRouter, Routes, Route} from "react-router-dom";


function App() {


  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/booking" element={<Booking />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App; 