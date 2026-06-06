import React from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Products } from "./components/Products";
import { Story } from "./components/Story";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div style={{ fontFamily: "system-ui, sans-serif", overflowX: "hidden" }}>
      <Navbar />
      <Hero />
      <Products />
      <Story />
      <Contact />
      <Footer />
    </div>
  );
}
