import React from "react";
import { Blog as data } from "../../Component/constants/Index";

export default function Blog() {
    return (
        <section className="w-full py-20  bg-white dark:bg-black transition-all duration-300">
            <div className="max-w-7xl mx-auto px-6 md:px-1">

                {/* HEADER */}
                <div className="flex justify-between items-center flex-wrap gap-4">
                    <div>
                        <div className="flex items-center gap-2 text-homely font-semibold">
                            <span className="h-3 w-3 rounded-full bg-homely"></span>
                            {data.tag}
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-black dark:text-white mt-3">
                            {data.title}
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 mt-2">
                            {data.subtitle}
                        </p>
                    </div>

                    {/* Button */}
                    <button className="px-8 py-3 bg-black dark:bg-white text-white dark:text-black rounded-full hover:opacity-80 transition">
                        Read all articles
                    </button>
                </div>

                {/* POSTS GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 mt-14">
                    {data.posts.map((item, i) => (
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
            </div>
        </section>
    );
}
