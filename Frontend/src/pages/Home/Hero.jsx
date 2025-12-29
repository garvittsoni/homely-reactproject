import React from "react";
import img from "../../assets/heroBanner.png";
import { IoBedOutline } from "react-icons/io5";
import { FaShower } from "react-icons/fa";
import { BiSolidCarGarage } from "react-icons/bi";


const Hero = () => {
    return (
        <div
            className="w-full h-screen flex items-center text-white px-6 md:px-[100px]  bg-gradient-to-b
          from-[#87CEEB]
          via-[#87CEFA]
          to-white/10
            dark:bg-gradient-to-b
          dark:from-[#87b5fa]
          dark:via-[#4298b0]
          dark:to-black "
            style={{
                backgroundImage: `, url(${img})`,
                backgroundPosition: "center right, center",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
            }}
        >
            <div className="flex flex-col md:flex-row items-center justify-between w-full ">

                {/* LEFT TEXT */}
                <div className="max-w-xl justify-center mt-16">
                    <p className="text-2xl">Palm springs, CA</p>
                    <h1 className="text-6xl md:text-8xl font-bold my-4 leading-tight">
                        Futuristic <br /> Haven
                    </h1>

                    <div className="flex gap-4 mt-6">
                        <button className="bg-white text-black h-12 w-40 rounded-full hover:bg-gray-200">
                            Get in Touch
                        </button>

                        <button className="border border-white text-white h-12 w-40 rounded-full hover:bg-white hover:text-black">
                            View Details
                        </button>
                    </div>
                </div>

                {/* RIGHT IMAGE WITH OVERLAY */}
                <div className=" mt-10 md:mt-0 md:w-[100%] flex-col">
                    <img
                        src={img}
                        alt="Hero Banner"
                        className="w-full drop-shadow-xl ml-[100px] mt-5 md:w-full h-full hidden md:block"
                    />
                    {/* 🔥 Overlay Box */}
                    <div className="
                absolute -bottom-32
                dark:bg-black bg-white backdrop-blur-3xl text-black dark:text-white
                rounded-xl shadow-xl right-0

                w-[100%] sm:w-[90%] md:w-[70%]
                px-6 md:px-16 py-10 md:py-16
                
                grid grid-cols-2 gap-6 place-items-center
                md:flex md:items-center md:justify-between md:gap-16 mb-30
            ">

                        <div className="flex flex-col items-center md:items-start">
                            <IoBedOutline size={25} className="font-semibold" />
                            <p className="text-lg mt-2 font-semibold">4 Bedrooms</p>
                        </div>

                        <div className="flex flex-col items-center md:items-start">
                            <FaShower size={22} className="font-semibold" />
                            <p className="text-lg mt-2 font-semibold">4 Bathrooms</p>
                        </div>

                        <div className="flex flex-col items-center md:items-start">
                            <BiSolidCarGarage size={25} className="font-semibold" />
                            <p className="text-lg mt-2 font-semibold">Garage</p>
                        </div>

                        <div className="text-center md:text-right">
                            <p className="text-lg font-semibold">$7,250,000</p>
                            <p className="text-xs opacity-80 font-semibold">For selling price</p>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
