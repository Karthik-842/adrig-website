"use client";
import Navbar from "@/app/components/Navbar";
import Contact from "@/app/components/Contact";
import Footer from "@/app/components/Footer";
import React from "react";
import FixedButton from "@/app/components/FixedButton";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { cvfeature, cvworks } from "@/app/assets/assets";

export default function ComputerVision() {
  return (
    <>
      <Navbar />
      <FixedButton />
      <section>
        <div className="flex flex-col items-center justify-center w-full min-h-[250px] bg-blue-900 gap-4 mt-10 px-4 py-10">
          <p className="text-3xl font-bold text-center text-white md:text-4xl">
            Computer Vision - ERP
          </p>
          <button
            onClick={() => {
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="flex items-center gap-2 px-6 py-2 text-blue-900 transition bg-white border cursor-pointer group rounded-xl hover:bg-gray-100"
          >
            Book a free Demo
            <ArrowRight className="w-0 transition-all duration-300 transform opacity-0 group-hover:w-5 group-hover:opacity-100 group-hover:translate-x-1" />
          </button>
        </div>

        <section className="flex flex-col items-center justify-center w-full min-h-[200px] gap-4 mt-10 px-5 text-center">
          <p className="mb-6 text-3xl font-bold text-blue-900 md:text-4xl">
            About CV-ERP
          </p>
          <p className="max-w-5xl text-base leading-relaxed md:text-xl">
            <b>CV-ERP</b> is a state-of-the-art computer vision-based ERP module
            designed for educational institutions, specifically focusing on
            staff-side enterprise resource planning. It offers comprehensive
            surveillance by connecting to the institution's cameras, tracking
            staff attendance, and automating payroll processes. With facial
            detection and recognition accuracy exceeding 98%, CV-ERP ensures
            efficient and accurate staff management.
          </p>
        </section>

        <section className="flex flex-col items-center justify-center w-full min-h-[200px] gap-6 mt-10 px-5">
          <p className="mb-6 text-3xl font-bold text-blue-900 md:text-4xl">
            Applications
          </p>
          <div className="grid max-w-6xl grid-cols-1 gap-6 mx-auto sm:grid-cols-2 md:grid-cols-3">
            {cvfeature.map((items, index) => (
              <div
                key={index}
                className="flex flex-col items-center gap-4 p-5 transition-all rounded-md shadow-md cursor-pointer hover:-translate-y-2"
              >
                <Image
                  src={items.image}
                  alt={items.title}
                  className="object-contain w-auto h-40"
                />
                <p className="text-lg font-bold text-center md:text-xl">
                  {items.title}
                </p>
                <p className="text-sm text-center">{items.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col items-center justify-center w-full min-h-[200px] gap-6 mt-10 px-5">
          <p className="mb-6 text-3xl font-bold text-blue-900 md:text-4xl">
            How It Works
          </p>
          <div className="grid max-w-6xl grid-cols-1 gap-6 mx-auto sm:grid-cols-2 md:grid-cols-3">
            {cvworks.map((items, index) => (
              <div
                key={index}
                className="flex flex-col items-center gap-4 p-5 transition-all rounded-md shadow-md cursor-pointer hover:-translate-y-2"
              >
                <Image
                  src={items.image}
                  alt={items.title}
                  className="object-contain w-auto h-40"
                />
                <p className="text-lg font-bold text-center md:text-xl">
                  {items.title}
                </p>
                <p className="text-sm text-center">{items.description}</p>
              </div>
            ))}
          </div>
        </section>
      </section>
      <Contact />
      <Footer />
    </>
  );
}
