import React from "react";
import { useState, useEffect } from "react";
import { ArrowUpToLine } from "lucide-react";

const FixedButton = () => {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>
      {showButton && (
        <button
          onClick={scrollToTop}
          className="fixed p-3 transition-all bg-white border border-gray-300 shadow-md cursor-pointer bottom-28 right-4 sm:right-6 rounded-xl hover:-translate-y-2 hover:bg-gray-200"
        >
          <ArrowUpToLine className="w-5 h-5 text-black" />
        </button>
      )}

      <button className="fixed z-20 px-6 py-2 sm:px-6 sm:py-3 text-[10px] sm:text-sm md:text-base font-semibold text-white transition-all bg-blue-600 rounded-full shadow-lg cursor-pointer bottom-6 right-4 sm:right-6 hover:bg-blue-700 hover:-translate-y-2 max-w-full whitespace-nowrap">
        Schedule a no obligation consultation
      </button>
    </div>
  );
};

export default FixedButton;
