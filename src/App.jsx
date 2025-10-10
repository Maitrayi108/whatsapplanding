// App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Import components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Import pages
import Home from "./components/Home";
import Products from "./components/Products";
import Categories from "./components/Categories";
import Contact from "./components/ContactUs";

function App() {
  return (
    <Router>
      <Navbar /> {/* Always visible */}
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer /> {/* Always visible */}
    </Router>
  );
}

export default App;
