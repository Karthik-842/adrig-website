"use client";
import React from "react";
import Image from "next/image";
import { tech } from "../assets/assets";
import Marquee from "react-fast-marquee";
import { services } from "../assets/assets";
import { motion } from "framer-motion";

const About = () => {
  return (
    <>
      <section className="flex justify-center py-4 bg-white w-[90%] mx-auto my-10 p-3 object-contain">
        <Marquee gradient={true} speed={50}>
          {tech.map((items, index) => (
            <div key={index} className="mx-6">
              <Image
                src={items}
                alt={`tech-${index}`}
                width={200}
                height={200}
              />
            </div>
          ))}
        </Marquee>
      </section>
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 py-6 my-6 bg-white w-[90%] mx-auto">
        {services.map((items, index) => (
          <div key={index} className="flex flex-col">
            <motion.p
              className="p-4 text-4xl font-bold text-center text-blue-600 sm:text-5xl"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, delay: index * 0.1 }}
            >
              {items.id}
            </motion.p>
            <p className="text-xl font-bold text-center sm:text-2xl md:text-3xl">
              {items.name}
            </p>
          </div>
        ))}
      </section>

      <div className="flex flex-col items-center justify-center py-6 my-6 bg-white w-[90%] mx-auto">
        <h2 className="text-2xl font-bold leading-snug text-center sm:text-3xl md:text-4xl">
          Building Innovative and Creative Solutions for the Fast-paced Digital
          World
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-center sm:text-base md:text-lg">
          With over 15 years of industry experience under our belt, we have
          helped startups as well as Fortune 500 companies innovate and grow in
          the dynamic business landscape. Whether it’s crafting custom solutions
          or ensuring their seamless integration into business workflows, our
          expertise has consistently delivered results.
        </p>
      </div>
    </>
  );
};

export default About;
