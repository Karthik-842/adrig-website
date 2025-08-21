"use client";
import Navbar from "@/app/components/Navbar";
import Contact from "@/app/components/Contact";
import Footer from "@/app/components/Footer";
import { ArrowRight } from "lucide-react";
import FixedButton from "@/app/components/FixedButton";
import { eyeq, eyeqfeature } from "@/app/assets/assets";
import Image from "next/image";
export default function EyeqPage() {
  return (
    <>
      <Navbar />
      <FixedButton />
      <section>
        <div className="flex flex-col items-center justify-center w-full min-h-[250px] bg-blue-900 gap-4 mt-12 md:mt-16 px-4 py-12 md:py-16">
          <p className="text-3xl font-bold text-center text-white md:text-5xl">
            EyeQ
          </p>
          <button
            onClick={() => {
              document
                .getElementById("contact")
                .scrollIntoView({ behavior: "smooth" });
            }}
            className="flex items-center gap-2 px-5 py-3 mx-auto text-blue-900 transition bg-white border cursor-pointer group rounded-xl hover:bg-gray-100"
          >
            Book a free Demo
            <ArrowRight className="w-0 transition-all duration-300 transform opacity-0 group-hover:w-5 group-hover:opacity-100 group-hover:translate-x-1" />
          </button>
        </div>

        <section className="flex flex-col items-center justify-center w-full gap-6 px-5 py-12 mt-12 md:mt-16 md:py-16">
          <p className="mb-6 text-3xl font-bold text-center text-blue-900 md:text-5xl">
            About EyeQ
          </p>
          <p className="max-w-4xl text-lg leading-relaxed text-center md:text-xl">
            <b>EyeQ</b> is an advanced AI-powered forensic image and video
            enhancement software developed by <b>ADRIG AI Technologies.</b> EyeQ
            is designed to improve clarity and identify truthfulness in forensic
            analysis by leveraging features such as motion deblur, denoising,
            exposure correction, and facial restoration.
          </p>
        </section>

        <section className="flex flex-col items-center justify-center w-full gap-6 px-5 py-12 mt-12 md:py-16 md:mt-16">
          <p className="mb-6 text-3xl font-bold text-center text-blue-900 md:text-5xl">
            Features
          </p>
          <div className="grid max-w-6xl grid-cols-1 gap-8 mx-auto sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {eyeq.map((items, index) => (
              <div
                key={index}
                className="flex flex-col items-center w-full gap-4 p-6 transition-all rounded-md shadow-md cursor-pointer hover:-translate-y-2"
              >
                <Image
                  src={items.image}
                  alt={items.title}
                  className="object-contain w-32 h-32 md:w-40 md:h-40"
                />
                <p className="text-lg font-bold text-center md:text-xl">
                  {items.title}
                </p>
                <p className="text-sm text-justify md:text-base">
                  {items.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col items-center justify-center w-full gap-6 px-5 py-12 mt-12 md:py-16 md:mt-16">
          <p className="mb-6 text-3xl font-bold text-center text-blue-900 md:text-5xl">
            Applications
          </p>
          <div className="grid max-w-6xl grid-cols-1 gap-8 mx-auto sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
            {eyeqfeature.map((items, index) => (
              <div
                key={index}
                className="flex flex-col items-center w-full gap-4 p-6 transition-all rounded-md shadow-md cursor-pointer hover:-translate-y-2"
              >
                <Image
                  src={items.image}
                  alt={items.title}
                  className="object-contain w-32 h-32 md:w-40 md:h-40"
                />
                <p className="text-lg font-bold text-center md:text-xl">
                  {items.title}
                </p>
                <p className="text-sm text-justify md:text-base">
                  {items.description}
                </p>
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
