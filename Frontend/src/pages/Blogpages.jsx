import React from "react";
import { Blogpage } from "../Component/constants/Index";

export default function Blogpages() {
  return (
    <>
      <section className="w-full bg-white dark:bg-black">

      {/* Header */}
      <div className="py-20 text-center">
        <span className="text-black dark:text-white font-semibold text-1xl flex justify-center items-center gap-2">
             Blog
        </span>

        <h2 className="text-5xl md:text-5xl font-bold text-black dark:text-white mt-4 font-bricolage">
          {Blogpage.title}
        </h2>

        <p className="text-gray-500 dark:text-gray-400 mt-3 max-w-lg mx-auto font-bricolage text-1xl">
          {Blogpage.subtitle}
        </p>
      </div>

    {/* POSTS GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 px-20 py-8">
              {Blogpage.posts.map((item, i) => (
                <div
                  key={i}
                  className="group rounded-2xl overflow-hidden cursor-pointer"
                >
    
                  {/* IMAGE */}
                  <div className="rounded-2xl overflow-hidden">
                    <img
                      src={item.img}
                      className="w-full h-[260px] object-cover transition-all duration-700 group-hover:scale-110 rounded-2xl"
                    />
                  </div>
    
                  {/* CONTENT BOX */}
                  <div className="mt-4 flex flex-col">
                    <h3 className="text-lg font-semibold text-black dark:text-white group-hover:text-homely transition-all duration-300">
                      {item.title}
                    </h3>
                    <div className="flex items-center justify-between mt-3">
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        {item.date}
                      </p>
                      <span className="px-4 py-[6px] bg-gray-200 dark:bg-[#1a1a1a] text-black dark:text-white rounded-full text-sm">
                        {item.tag}
                      </span>
    
                    </div>
                  </div>
    
                </div>
              ))}
    
            </div>
    </section>
    </>
  );
}