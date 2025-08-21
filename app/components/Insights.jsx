import React from "react";
import Image from "next/image";
import { insight } from "../assets/assets";

const Insights = () => {
  const handleScroll = () => {
    const section = document.getElementById("nav");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-[90%] mx-auto">
        {insight.map((items, index) => (
          <div
            key={index}
            className="flex flex-col gap-4 p-5 transition-all rounded-md shadow-md cursor-pointer hover:-translate-y-2"
          >
            <Image
              src={items.image}
              alt={items.title}
              className="object-cover w-full rounded-md h-60"
            />
            <p className="text-lg font-bold sm:text-xl">{items.title}</p>
            <p className="text-sm text-justify sm:text-base">
              {items.description}
            </p>
            <button
              onClick={handleScroll}
              className="px-4 py-2 mx-auto text-sm text-blue-600 transition-all border rounded-md cursor-pointer sm:text-base hover:bg-blue-600 hover:text-white"
            >
              Read more
            </button>
          </div>
        ))}
      </section>
    </>
  );
};

export default Insights;
