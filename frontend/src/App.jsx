import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./landing _page/home/HomePage";
import SignUp from "./landing _page/signup/SignUp";
import About from "./landing _page/about/AboutPage";
import ProductPage from "./landing _page/product/ProductPage";
import PricingPage from "./landing _page/pricing/PricingPage";
import SupportPage from "./landing _page/support/SupportPage";
import NavBar from "./landing _page/NavBar";
import Footer from "./landing _page/Footer";
import NotFound from "./landing _page/NotFound";
import Login from "./landing _page/signup/Login";

export default function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />}></Route>
        <Route path="/homepage" element={<HomePage />}></Route>
        <Route path="/signup" element={<SignUp />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/product" element={<ProductPage />}></Route>
        <Route path="/pricing" element={<PricingPage />}></Route>
        <Route path="/support" element={<SupportPage />}></Route>
        <Route path="/login" element={<Login />}></Route>

        <Route path="*" element={<NotFound />}></Route>
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
