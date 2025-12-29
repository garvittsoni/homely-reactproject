import React from "react";
import { FaTwitter, FaFacebookF, FaInstagram } from "react-icons/fa6";
// import { Footer as data } from "./constants/Index";
// import { Footer as data } from "../../Component/constants/Index";
// import { Footer as data } from "../../Component/constants/index.js";
import { Footer as data } from "../Component/constants/Index.js";




export default function Footer() {
  return (
    <footer className="w-full bg-[#172023] text-white py-12">

      {/* TOP ROW */}
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row justify-between items-start gap-10">

        {/* LEFT TEXT */}
        <div className="max-w-md">
          <p className="text-gray-300 text-lg">
            {data.topText}
          </p>

          <div className="flex items-center gap-6 mt-6 text-xl">
            <FaTwitter className="cursor-pointer hover:text-homely duration-200" />
            <FaFacebookF className="cursor-pointer hover:text-homely duration-200" />
            <FaInstagram className="cursor-pointer hover:text-homely duration-200" />
          </div>
        </div>

        {/* EMAIL + BUTTON */}
        <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">

          <input
            type="text"
            placeholder={data.emailPlaceholder}
            className="bg-[#1f2a2d] px-6 py-3 rounded-full outline-none w-full md:w-80 text-white placeholder-gray-400"
          />

          <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition">
            {data.subscribeBtn}
          </button>
        </div>

        {/* RIGHT SIDE TEXT */}
        <p className="text-gray-400 text-sm max-w-md">
          {data.subscribeNote}
        </p>
      </div>

      {/* DIVIDER */}
      <div className="max-w-7xl mx-auto mt-10 border-t border-gray-700"></div>

      {/* BOTTOM CONTENT */}
      <div className="max-w-7xl mx-auto px-6 mt-12 flex flex-col lg:flex-row justify-between gap-10">

        {/* LEFT BIG TEXT */}
        <div>
          <h2 className="text-4xl font-bold leading-tight">
            {data.bottomHeading1} <br /> {data.bottomHeading2}
          </h2>

          <button className="mt-6 px-8 py-3 bg-homely text-white rounded-full text-lg hover:opacity-90 transition">
            {data.ctaBtn}
          </button>
        </div>

        {/* RIGHT LINKS */}
        <div className="grid grid-cols-2 gap-12 text-gray-300 text-lg">
          <div className="space-y-3">
            {data.leftLinks.map((item, i) => (
              <p key={i}>{item}</p>
            ))}
          </div>

          <div className="space-y-3">
            {data.rightLinks.map((item, i) => (
              <p key={i}>{item}</p>
            ))}
          </div>
        </div>
      </div>

      {/* FOOTER BOTTOM */}
      <div className="max-w-7xl mx-auto px-6 mt-12 flex flex-col md:flex-row justify-between text-gray-400 text-sm">

        <p>©2025 Homely - Design & Developed by GetNextJs Templates</p>

        <div className="flex gap-6 mt-4 md:mt-0">
          <p>Terms & Conditions</p>
          <p>Privacy policy</p>
        </div>
      </div>

    </footer>
  );
}