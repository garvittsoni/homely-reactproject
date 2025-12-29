import React from "react";
import { Testimonials as details } from "../../Component/constants/Index";
import { FaHome } from "react-icons/fa";

export default function Testimonials() {
  return (
    <section className="w-full py-20 relative bg-[#172023] overflow-hidden">

      {/* BACKGROUND VECTOR */}
      <img
        src={details.shape}
        className="absolute right-0 bottom-0 w-[650px] hidden md:block"
      />

      <div className="max-w-7xl ml-16 px-6 md:px-16 relative z-10">

        {/* TAG */}
        <div className="flex items-center gap-2 text-homely font-semibold -ml-12">
          <span className="h-3 w-3 rounded-full bg-homely"></span>
          {details.tag}
        </div>

        {/* TITLE */}
        <h2 className="text-4xl -ml-12 md:text-6xl font-bold mt-4 text-white">
          {details.title}
        </h2>

        {/* MAIN GRID */}
        <div className="grid md:grid-cols-2 gap-12 mt-10 items-center">

          {/* LEFT SIDE CONTENT */}
          <div className="-ml-16">
            <div className="flex gap-4">
              <FaHome className="text-homely text-8xl" />
              <p className="text-gray-300 text-xl leading-relaxed ">
                {details.review}
              </p>
            </div>

            <div className="mt-10">
              <div className="flex items-center gap-4">
                {/* USER IMAGE (MOBILE ONLY) */}
                <img
                  src={details.mainImg}
                  className="w-16 h-16 rounded-full object-cover md:hidden"
                />
                <div>
                  <p className="text-white text-lg font-semibold ml-6">{details.name}</p>
                  <p className="text-gray-400 text-sm ml-6">{details.role}</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE IMAGE — Desktop Only */}
          <div className="hidden md:flex justify-end ">
            <img
              src={details.mainImg}
              className="w-[380px] h-[380px] rounded-3xl object-cover shadow-xl"
            />
          </div>

        </div>
      </div>
    </section>
  );
}