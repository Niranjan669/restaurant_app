import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Home from "./pages/Home";
import Restaurants from "./pages/Restaurants";
import MenuPage from "./pages/MenuPage";
import Footer from "./components/Footer";

export default function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/restaurants" element={<Restaurants />} />
        <Route path="/menu/:id" element={<MenuPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
