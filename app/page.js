"use client";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import About from "./components/About";
import Details from "./components/Details";
import Insights from "./components/Insights";
import FixedButton from "./components/FixedButton";

export default function Home() {
  return (
    <>
    <Navbar />
    <FixedButton />
    <Header />
    <About />
    <Details />
    <Contact />
    <Insights />
    <Footer />
    </>
  );
}
