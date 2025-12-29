import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, } from "react-icons/fa";
import { Contact as data } from "../Component/constants/Index";

export default function Contact() {
  return (
    <section className="w-full py-32 bg-white dark:bg-[#000000] transition-all duration-300">

      {/* TAG */}
      <div className="text-center">
        <div className="flex justify-center items-center gap-2 text-slate-400 font-semibold">
          <span className="h-3 w-3 bg-homely rounded-full"></span>
          {data.tag}
        </div>

        {/* HEADING */}
        <h1 className="text-4xl md:text-5xl font-bold mt-4 font-bricolage text-black dark:text-white">
          {data.heading}
        </h1>

        <p className="text-gray-600 dark:text-gray-400 mt-3 max-w-3xl mx-auto text-center text-lg">
          {data.subtitle}
        </p>
      </div>

      {/* MAIN CONTAINER */}
      <div className="
          max-w-[92%] mx-auto mt-14
          bg-white dark:bg-[#000000]
          border border-black/10 dark:border-white/10
          shadow-2xl shadow-black/20 dark:shadow-white/10 rounded-2xl
          p-4
          grid grid-cols-1 lg:grid-cols-[40%_60%]
        ">

        {/* LEFT IMAGE BOX */}
        <div className="relative rounded-2xl overflow-hidden w-[100%] lg:w-[90%] sm:w-[100%] h-[100%]">

          <img
            src={data.image}
            className="w-full h-full object-cover"
          />

          {/* DARK OVERLAY */}
          <div className="absolute inset-0 bg-black/40"></div>

          {/* TEXT OVER IMAGE */}
          <div className="absolute inset-0 p-8 flex flex-col justify-end text-white ">

            <h2 className="text-2xl font-bold">{data.infoTitle}</h2>
            <p className="mt-2 text-gray-200">{data.infoDesc}</p>

            <div className="lg:mt-[230px] sm:mt-[100px] space-y-5 text-lg">

              <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-xl" />
                <p>{data.phone}</p>
              </div>

              <div className="flex items-center gap-3">
                <FaEnvelope className="text-xl" />
                <p>{data.email}</p>
              </div>

              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-xl" />
                <p>{data.location}</p>
              </div>

            </div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <form className="space-y-8 mt-8 p-2 ">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Name*"
              className="
                  w-full px-5 py-4 rounded-xl
                  bg-gray-100 dark:bg-[#151515]
                  text-black dark:text-white
                  outline-none
                "
            />

            <input
              type="number"
              placeholder="Phone number*"
              className="
                  w-full px-5 py-4 rounded-xl
                  bg-gray-100 dark:bg-[#151515]
                  text-black dark:text-white
                  outline-none
                "
            />
          </div>

          <input
            type="email"
            placeholder="Email address*"
            className="
                w-full px-5 py-4 rounded-xl
                bg-gray-100 dark:bg-[#151515]
                text-black dark:text-white
                outline-none
              "
          />

          <textarea
            placeholder="Write here your message"
            className="
                w-full h-48 px-5 py-4 rounded-xl
                bg-gray-100 dark:bg-[#151515]
                text-black dark:text-white
                outline-none resize-none
              "
          ></textarea>

          <button
            className="
                lg:px-10 md:px-10 sm:px-52 py-4 rounded-full bg-homely text-white
                font-bricolage hover:bg-black transition
              "
          >
            Send message
          </button>
        </form>

      </div>
    </section>
  );
}
