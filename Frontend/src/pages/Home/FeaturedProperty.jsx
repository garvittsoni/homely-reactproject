import React from "react";
import img from "../../assets/images/image-1.jpg";
import { CiLocationOn } from "react-icons/ci";
import { IoBedOutline } from "react-icons/io5";
import { LuBath } from "react-icons/lu";
import { BiSolidCarGarage } from "react-icons/bi";
import { FaCocktail } from "react-icons/fa";

export default function FeaturedProperty() {
  return (
    <section className="w-full py-12 px-6 min-h-screen bg-white dark:bg-black text-black dark:text-white flex flex-col lg:flex-row items-center justify-center gap-10 lg:p-20 transition-all duration-300">

      {/* image */}
      <div className="w-full lg:w-[50%] overflow-hidden">
        <img
          src={img}
          alt=""
          className="rounded-3xl w-full h-[300px] sm:h-[400px] md:h-[480px] lg:h-[550px] object-cover hover:scale-105 transition-all duration-300"
        />
      </div>

      {/* text + icons */}
      <div className="w-full lg:w-[50%] flex flex-col p-4 sm:p-6 lg:p-9 gap-6 mb-20">

        {/* details */}
        <div className="space-y-4">
          <h2 className="text-xl leading-tight text-gray-600 dark:text-gray-400">
            Featured Property
          </h2>

          <h1 className="text-4xl sm:text-5xl font-semibold leading-snug">
            Modern luxe villa
          </h1>

          <span className="text-lg flex items-center gap-2 text-gray-600 dark:text-gray-400">
            <CiLocationOn className="text-2xl" />
            20 S Aurora Ave, Miami
          </span>

          <p className="text-[17px] leading-relaxed text-gray-700 dark:text-gray-400">
            Experience luxury living at modern luxe villa, located at 20 S Aurora Ave, Miami.
            Priced at $1,650,500, this 560 ft² smart home offers 4 bedrooms, 3 bathrooms, and
            spacious living areas. Enjoy energy efficiency, natural light, security systems,
            outdoor spaces, and 2 bar areas—perfect for 8+ guests. Built in 2025.
          </p>
        </div>

        {/* icons */}
        <div className="grid grid-cols-2 sm:grid-cols-2 gap-8 mt-8">
          <span className="text-xl flex items-center gap-4 text-black dark:text-white">
            <IoBedOutline className="text-2xl" />4 Bedrooms
          </span>
          <span className="text-xl flex items-center gap-4 text-black dark:text-white">
            <LuBath className="text-2xl" />3 Bathrooms
          </span>
          <span className="text-xl flex items-center gap-4 text-black dark:text-white">
            <BiSolidCarGarage className="text-2xl" />2 Garages
          </span>
          <span className="text-xl flex items-center gap-4 text-black dark:text-white">
            <FaCocktail className="text-2xl" />2 Bars
          </span>
        </div>

        {/* button + price */}
        <div className="flex items-center gap-8">
          <button className="bg-[#08bf8b] text-white w-40 h-12 rounded-full hover:bg-[#0a8f68] transition-all duration-200 font-semibold mt-6">
            Get in Touch
          </button>
          <h1 className="mt-6 font-semibold text-3xl">$1,650,500</h1>
        </div>
      </div>
    </section>
  );
}
