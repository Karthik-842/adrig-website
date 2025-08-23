"use client";
import React from 'react'
import Navbar from "@/app/components/Navbar";
import Contact from "@/app/components/Contact";
import Footer from "@/app/components/Footer";
import FixedButton from "@/app/components/FixedButton";

const layout = ({children}) => {
  return (
    <>
        <Navbar />
        <FixedButton />
        {children}
        <Contact />
        <Footer />
    </>
  )
}

export default layout