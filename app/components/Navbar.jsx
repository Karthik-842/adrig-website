"use client";
import { useState, useEffect } from "react";
import { assets, products, categories } from "../assets/assets";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [showProducts, setShowProducts] = useState(false);
  const [showServices, setShowServices] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Generative AI");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showMobileProducts, setShowMobileProducts] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToContact = () => {
    const section = document.getElementById("contact");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenu(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 z-20 w-full transition-all duration-300 ${
        scrolled
          ? "bg-gray-100 opacity-90 hover:opacity-100"
          : "bg-gray-100 opacity-100"
      }`}
      id="nav"
    >
      <div className="flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image src={assets.adrig} alt="logo" className="w-10 h-10" />
          <Link href="/">
            <h1 className="text-lg font-bold text-blue-700 md:text-2xl">
              ADRIG TECHNOLOGIES
            </h1>
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="items-center hidden gap-6 md:flex">
          {/* AI Products */}
          <div
            onMouseEnter={() => setShowProducts(true)}
            onMouseLeave={() => setShowProducts(false)}
            className="relative"
          >
            <button className="flex items-center font-semibold transition cursor-pointer hover:text-blue-600">
              AI PRODUCTS <ChevronDown className="w-4 h-4 ml-1" />
            </button>

            <div
              className={`absolute right-0 mt-4 w-[60vw] bg-white border border-gray-700 shadow-md rounded-xl overflow-hidden transition-all duration-700 ease-in-out ${
                showProducts
                  ? "max-h-[1000px] opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              <section className="py-6">
                <div className="grid gap-6 px-6 sm:grid-cols-2 md:grid-cols-3">
                  {products.map((product, index) => (
                    <Link
                      href={product.link}
                      key={index}
                      className="flex flex-col items-center justify-center p-6 bg-[#044ad5] rounded-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-lg text-white"
                    >
                      <div className="mb-4 text-4xl">{product.icon}</div>
                      <h3 className="text-lg font-medium">{product.title}</h3>
                    </Link>
                  ))}
                </div>
              </section>
            </div>
          </div>

          {/* Services */}
          <div
            onMouseEnter={() => setShowServices(true)}
            onMouseLeave={() => setShowServices(false)}
            className="relative"
          >
            <button className="flex items-center font-semibold transition cursor-pointer hover:text-blue-600">
              SERVICES <ChevronDown className="w-4 h-4 ml-1" />
            </button>

            <div
              className={`absolute right-0 mt-4 w-[80vw]  bg-white border border-gray-700 shadow-md rounded-xl overflow-hidden transition-all duration-700 ease-in-out ${
                showServices
                  ? "max-h-[1000px] opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              <div className="flex overflow-hidden border shadow-lg rounded-xl">
                {/* Sidebar */}
                <div className="w-1/4 p-4 space-y-2 bg-gray-100 border-r">
                  {Object.keys(categories).map((cat) => (
                    <button
                      key={cat}
                      onMouseEnter={() => setActiveCategory(cat)}
                      className={`flex justify-between items-center w-full px-3 py-2 rounded-lg text-left text-sm font-medium transition ${
                        activeCategory === cat
                          ? "text-blue-600 bg-white"
                          : "hover:bg-gray-200 text-gray-800"
                      }`}
                    >
                      {cat}
                      <span className="ml-2">›</span>
                    </button>
                  ))}
                </div>

                {/* Content */}
                <div className="w-3/4 p-6 transition-all">
                  <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
                    {categories[activeCategory].map((item, i) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={i}
                          className="flex flex-col items-center justify-center p-6 text-white bg-[#044ad5] shadow rounded-xl transition-transform hover:-translate-y-2 hover:shadow-lg"
                        >
                          <Icon className="w-10 h-10 mb-3" />
                          <p className="text-sm font-medium text-center">
                            {item.title}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Button */}
          <button
            onClick={handleScrollToContact}
            className="px-4 py-2 text-white transition bg-blue-700 rounded-md hover:bg-blue-900"
          >
            CONTACT US
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="p-2 text-white bg-blue-700 rounded-md md:hidden"
        >
          {mobileMenu ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenu && (
        <div className="flex flex-col items-center gap-6 px-6 py-6 bg-gray-100 border-t md:hidden">
          <div className="relative inline-block ">
            <button
              onClick={() => setShowMobileProducts(!showMobileProducts)}
              className="flex items-center justify-center px-2 py-1 text-sm font-medium transition-colors duration-200 hover:text-blue-600"
            >
              AI PRODUCTS <ChevronDown className="w-4 h-4 ml-1" />
            </button>
            {showMobileProducts && (
    <div className="flex flex-col w-full gap-4 px-4 py-4 rounded-md bg-gray-50">
      {products.map((product, index) => (
        <Link
          href={product.link}
          key={index}
          className="block w-full px-4 py-3 text-center text-white bg-[#044ad5] rounded-lg transition-all duration-300 hover:bg-blue-800"
        >
          <h3 className="text-base font-medium">{product.title}</h3>
        </Link>
      ))}
    </div>
  )}
          </div>
          <button className="flex items-center justify-center px-2 py-1 text-sm font-medium transition-colors duration-200 hover:text-blue-600">
            SERVICES <ChevronDown className="w-4 h-4 ml-1" />
          </button>
          <button
            onClick={handleScrollToContact}
            className="px-4 py-2 text-white transition bg-blue-700 rounded-md hover:bg-blue-900"
          >
            CONTACT US
          </button>
        </div>
      )}
    </nav>
  );
}
