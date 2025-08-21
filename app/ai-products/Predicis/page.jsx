"use client";
import Navbar from "@/app/components/Navbar";
import Contact from "@/app/components/Contact";
import Footer from "@/app/components/Footer";
import FixedButton from "@/app/components/FixedButton";
import { assets, predicis } from "@/app/assets/assets";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Predicis() {
  return (
    <>
      <Navbar />
      <FixedButton />
      <section>
        <div className="flex flex-col items-center justify-center w-full min-h-[250px] bg-blue-900 gap-4 mt-12 md:mt-16 px-4 py-12 md:py-16">
          <p className="text-3xl font-bold text-center text-white md:text-5xl">
            Predicis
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

        <section className="flex flex-col items-center justify-center w-full min-h-[200px] gap-4 mt-12 md:mt-16 px-5 py-12 md:py-16">
          <p className="mb-6 text-3xl font-bold text-center text-blue-900 md:text-5xl">
            About Predicis
          </p>
          <p className="max-w-4xl text-lg leading-relaxed text-center md:text-xl">
            <b>Predicis</b> is an advanced medical assistance software developed
            by <b>ADRIG AI Technologies.</b> Designed specifically for medical
            institutions, Predicis leverages cutting-edge AI and computer vision
            technologies to assist patients by detecting and diagnosing over 10+
            diseases, including pneumonia, COVID-19, breast cancer, and diabetic
            retinopathy.
          </p>
        </section>

        <section className="flex flex-col items-center justify-center w-full gap-6 px-5 py-12 mt-12 md:py-16 md:mt-16">
          <p className="mb-6 text-3xl font-bold text-center text-blue-900 md:text-5xl">
            Feature
          </p>
          <div className="grid max-w-6xl grid-cols-1 gap-8 mx-auto sm:grid-cols-2 lg:grid-cols-2">
            {predicis.map((items, index) => (
              <div
                key={index}
                className="flex flex-col items-center w-full gap-4 p-6 transition-all rounded-md shadow-md cursor-pointer hover:-translate-y-2"
              >
                <Image
                  src={items.icon}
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
            Accuracy
          </p>
          <Image
            src={assets.accuracy}
            alt="accuracyrate"
            className="object-contain h-auto mb-6 w-60 md:w-80 lg:w-96"
          />
          <p className="max-w-3xl text-lg leading-relaxed text-center md:text-xl">
            Predicis boasts an impressive accuracy rate of over 98%, making it
            one of the most reliable tools available for medical diagnosis and
            patient assistance. Our extensive testing and validation processes
            ensure that Predicis delivers accurate and trustworthy results every
            time.
          </p>
        </section>
      </section>

      <section id="contact">
        <Contact />
      </section>
      <Footer />
    </>
  );
}
