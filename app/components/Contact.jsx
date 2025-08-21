import React from "react";
import Image from "next/image";
import { useState } from "react";
import { assets } from "../assets/assets";

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "bb8d8e02-f198-42ca-87d4-0fe0c2f2d45e");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div
      className="w-full px-6 sm:px-10 md:px-[12%] py-10 scroll-mt-20 bg-no-repeat bg-center flex flex-col items-center"
      id="contact"
    >
      <h2 className="text-2xl font-bold text-center sm:text-3xl md:text-4xl">
        What Can We Build for You?
      </h2>

      <p className="max-w-2xl mx-auto mt-4 mb-10 text-sm text-center sm:text-base md:text-lg">
        Let's discuss your ideas. We will send you an NDA before we talk. All
        the information is kept confidential.
      </p>

      <form onSubmit={onSubmit} className="w-full max-w-2xl mx-auto">
        <div className="grid gap-6 mb-8 sm:grid-cols-2">
          <input
            type="text"
            placeholder="Name"
            required
            className="w-full p-3 bg-white border border-gray-300 rounded-md"
            name="name"
          />
          <input
            type="number"
            placeholder="Phone number"
            required
            className="w-full p-3 bg-white border border-gray-300 rounded-md"
            name="phone"
          />
        </div>

        <div className="grid gap-6 mb-8 sm:grid-cols-2">
          <input
            type="text"
            placeholder="Company name"
            required
            className="w-full p-3 bg-white border border-gray-300 rounded-md"
            name="company"
          />
          <input
            type="email"
            placeholder="Email"
            required
            className="w-full p-3 bg-white border border-gray-300 rounded-md"
            name="email"
          />
        </div>

        <textarea
          rows={6}
          placeholder="Tell us about your project..."
          className="w-full p-4 mb-6 bg-white border border-gray-300 rounded-md"
          name="message"
        />

        <div className="flex items-center gap-2 mb-6">
          <input type="checkbox" required className="w-4 h-4" name="terms" />
          <span className="text-sm font-medium sm:text-base">
            Send me the Signal Non-Disclosure Agreement (NDA)
          </span>
        </div>

        <button
          type="submit"
          className="flex items-center gap-2 px-6 py-3 mx-auto text-white transition duration-300 bg-blue-500 rounded-full cursor-pointer sm:px-8 hover:bg-blue-800"
        >
          Start a conversation
          <Image
            src={assets.right_arrow_white}
            alt="Send Icon"
            className="w-4 sm:w-5"
          />
        </button>
        <p className="mt-4 text-center">{result}</p>
      </form>
    </div>
  );
};

export default Contact;
