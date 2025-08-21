import React from "react";
import { solutions, model, works, details } from "../assets/assets";

const Details = () => {
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-[90%] mx-auto">
        {details.map((items, index) => (
          <div
            key={index}
            className="flex flex-col gap-4 p-5 transition-all rounded-md shadow-md hover:-translate-y-2"
          >
            <items.icon className="w-10 h-10 text-blue-600" />
            <p className="text-lg font-bold sm:text-xl">{items.title}</p>
            <p className="text-sm text-justify sm:text-base">
              {items.description}
            </p>
          </div>
        ))}
      </div>

      <section className="pt-20">
        <p className="py-5 font-sans text-2xl font-bold text-center sm:text-3xl md:text-4xl">
          Redefining Industries with Creative Software Solutions
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-[90%] md:max-w-[60%] mx-auto">
          {solutions.map((items, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center gap-4 p-5 transition-all rounded-md shadow-md cursor-pointer hover:-translate-y-2"
            >
              <items.icon className="w-10 h-10 text-blue-600" />
              <p className="text-lg font-bold text-center sm:text-xl">
                {items.title}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="pt-10">
        <p className="py-5 font-sans text-2xl font-bold text-center sm:text-3xl md:text-4xl">
          Our Engagement Models
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-[90%] mx-auto">
          {model.map((items, index) => (
            <div
              key={index}
              className="flex flex-col gap-4 p-5 transition-all rounded-md shadow-md cursor-pointer hover:-translate-y-2"
            >
              <items.icon className="w-10 h-10 text-blue-600" />
              <p className="text-lg font-bold sm:text-xl">{items.title}</p>
              <p className="text-sm text-justify sm:text-base">
                {items.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="pt-10">
        <p className="py-5 font-sans text-2xl font-bold text-center sm:text-3xl md:text-4xl">
          Get Started Today
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-[90%] mx-auto">
          {works.map((items, index) => (
            <div
              key={index}
              className="flex flex-col gap-4 p-5 transition-all rounded-md shadow-md cursor-pointer hover:-translate-y-2"
            >
              <items.icon className="w-10 h-10 text-blue-600" />
              <p className="text-lg font-bold sm:text-xl">{items.title}</p>
              <p className="text-sm text-justify sm:text-base">
                {items.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Details;
