"use client";
import Link from "next/link";
import { assets } from "../assets/assets";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Header() {
  return (
    <>
      <div className="flex flex-col-reverse md:flex-row items-center justify-between w-full bg-blue-900 min-h-[650px] px-6 md:px-10 py-10">
        <div className="flex flex-col max-w-xl gap-6 text-center md:pl-5 md:text-left">
          <p className="font-serif text-2xl font-semibold leading-snug text-white sm:text-3xl md:text-4xl">
            AI development company enabling innovation and rapid development.
          </p>
          <p className="text-lg font-medium text-white sm:text-xl md:text-2xl">
            We build cutting-edge AI solutions for startups and enterprises
          </p>
          <button
            onClick={() => {
              document
                .getElementById("contact")
                .scrollIntoView({ behavior: "smooth" });
            }}
            className="flex items-center self-center justify-center gap-2 px-6 py-3 mt-4 text-sm font-semibold text-blue-900 transition-all bg-white rounded-full shadow-md cursor-pointer md:justify-start md:self-start sm:text-base md:text-lg group hover:bg-gray-200"
          >
            Get in touch
            <ArrowRight className="w-0 transition-all duration-300 transform opacity-0 group-hover:w-5 group-hover:opacity-100 group-hover:translate-x-1" />
          </button>
        </div>

        <div className="flex items-center justify-center mt-10 sm:mt-12 md:mt-10 md:px-10 sm:py-10">
          <Image
            src={assets.Home}
            alt="Home"
            className="w-[250px] sm:w-[350px] md:w-[450px] h-auto object-contain"
          />
        </div>
      </div>
    </>
  );
}
