import React from "react";
import { videoData } from "../../Component/constants/Index";

const Video = () => {
    return (
        <section className="w-full py-10 bg-white dark:bg-black transition-all duration-300">
            <div className="relative w-[90%] mx-auto rounded-3xl overflow-hidden shadow-lg">

                {/* VIDEO */}
                <video
                    src={videoData.video}
                    autoPlay
                    loop
                    muted
                    className="w-full h-[40vh] sm:h-[50vh] md:h-[70vh] lg:h-[85vh] xl:h-[120vh] object-cover"
                />

                {/* DARK OVERLAY */}
                <div className="absolute inset-0 bg-black/10 dark:bg-black/30"></div>

                {/* TEXT CONTENT */}
                <div className="absolute inset-0 flex flex-col font-bricolage items-center justify-center text-center text-white px-4">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl">
                        {videoData.headingLine1} <br /> {videoData.headingLine2}
                    </h1>

                    <button className="mt-6 px-6 py-3 sm:px-7 sm:py-4 text-base rounded-full bg-white text-black shadow hover:scale-105 transition-all duration-300">
                        {videoData.buttonText}
                    </button>
                </div>

                {/* TICKER BAR */}
                <div className="absolute bottom-0 w-full bg-homely py-4 overflow-hidden">
                    <div className="flex whitespace-nowrap animate-marquee gap-10 px-6">
                        {videoData.tickerMessages?.map((msg, i) => (
                            <span key={i} className="text-white text-sm sm:text-base font-semibold tracking-wide">
                                {msg}
                            </span>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Video;
