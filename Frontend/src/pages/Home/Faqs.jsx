import React from "react";
import { FaqSection as data } from "../../Component/constants/Index";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";

export default function Faqs() {
  return (
    <section className="w-full py-36 bg-white dark:bg-black transition-all duration-300 p-10">

      <div className="mx-auto px-6 grid lg:grid-cols-2 gap-16 items-start">

        {/* IMAGE SAME */}
        <div className="order-1 lg:order-none">
          <img
            src={data.image}
            alt="faq-img"
            className="
              w-full 
              h-[320px] 
              sm:h-[380px] 
              md:h-[450px] 
              lg:h-[620px] 
              rounded-3xl 
              object-cover
            "
          />
        </div>

        {/* FAQ CONTENT */}
        <div className="order-2 lg:order-none">

          {/* TAG */}
          <div className="flex items-center gap-2 text-homely font-semibold">
            <span className="h-3 w-3 rounded-full bg-homely"></span>
            {data.tag}
          </div>

          {/* TITLE */}
          <h2 className="text-4xl md:text-5xl font-bold mt-4 text-black dark:text-white font-bricolage leading-snug">
            {data.titleLine1} <br /> {data.titleLine2}
          </h2>

          {/* SUBTITLE */}
          <p className="mt-4 text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
            {data.subtitle}
          </p>

          {/* FAQ LIST */}
          <div className="mt-10 space-y-5">
            {data.faqs.map((faq, i) => (
              <details
                key={i}
                className=" rounded-xl overflow-hidden transition-all"
              >
                <summary
                  className="flex justify-between items-center px-6 py-4 bg-gray-100 dark:bg-[#1a1a1a] 
                  text-black dark:text-white font-bricolage text-lg cursor-pointer list-none"
                >
                  {faq.question}

                  <span className="text-xl transition-all duration-300 group-open:rotate-180">
                    <MdOutlineKeyboardArrowUp />
                  </span>
                </summary>

                {/* CLEAN ANSWER NO BG */}
                <p className="px-6 py-4 text-gray-600 dark:text-gray-400 text-[17px] leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
