import React from 'react';
import vector from '../../assets/Vector.png';
import villaImage from '../../assets/villas.jpg';
import appartment from '../../assets/appartment.jpg';
import luxuryVilla from '../../assets/perlvilla.jpg';
import officeSpacesImage from '../../assets/apartment.jpg';
import { FiArrowRight } from "react-icons/fi";

const carddetailsleft = [
  {
    img: luxuryVilla,
    title: "Luxury Villas",
    description:
      "Experience elegance and comfort with our exclusive luxury villas.",
    icon: FiArrowRight
  },
];

const carddetailsright = [
  {
    img: appartment,
    title: "Apartment",
    description: "Modern apartments designed for urban lifestyle.",
    icon: FiArrowRight
  },
  {
    img: officeSpacesImage,
    title: "Office Spaces",
    description: "Premium office spaces built for productivity.",
    icon: FiArrowRight
  },
]

const Categories = () => {
  return (
    <section className="bg-white dark:bg-black w-full px-6 md:px-20 py-16 space-y-12 transition-colors duration-300">
      {/* 🖼 Background Image Left */}
      <img
        src={vector}
        alt="vector"
        className="absolute left-0 sm:left-10 h-full w-auto object-cover mt-16"
      />

      {/* Top Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mt-28">

        {/* Text Content */}
        <div className="space-y-6 sm:justify-center lg:items-start mt-14">
          <p className="text-sm uppercase text-gray-500 dark:text-gray-400 tracking-wide">
            Categories
          </p>

          <h2 className="text-3xl md:text-5xl font-semibold leading-tight text-gray-900 dark:text-white">
            Explore best properties <br /> with expert services.
          </h2>

          <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base leading-relaxed">
            Discover a diverse range of premium properties, from luxurious apartments
            to spacious villas, tailored to your needs.
          </p>

          <button className="bg-green-700 hover:bg-green-800 text-white font-semibold px-8 py-3 rounded-3xl transition">
            View Properties
          </button>
        </div>

        {/* Right Side Image Card */}
        <div className="relative rounded-2xl overflow-hidden group cursor-pointer">
          <img
            src={villaImage}
            alt="Residential Homes"
            className="rounded-2xl w-full h-[300px] md:h-[420px] object-cover"
          />

          {/* Text Overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
            <h1 className="text-xl md:text-2xl font-semibold">Residential Homes</h1>
            <p className="text-sm md:text-base">
              Experience luxury living in our exclusive residential homes.
            </p>
          </div>
        </div>
      </div>

      {/* Section 2 Responsive Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Left Big Card */}
        {carddetailsleft.map((card, index) => (
          <div
            key={index}
            className="relative rounded-2xl overflow-hidden h-72 md:h-[450px] group cursor-pointer"
          >
            <img
              src={card.img}
              className="w-full h-full object-cover transition-all duration-300 group-hover:scale-105"
              alt={card.title}
            />

            {/* Overlay Text */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-5 flex flex-col justify-end">
              <h1 className="text-white text-xl md:text-3xl font-semibold 
      opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                {card.title}
              </h1>

              <p className="text-white/90 text-sm md:text-lg
      opacity-0 translate-y-4 delay-100 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                {card.description}
              </p>
            </div>

            {/* Animated Button */}
            <button className="
    absolute top-5 right-5 bg-white dark:bg-gray-800 
    text-black dark:text-white p-3 rounded-full shadow-lg
    transition-all duration-500
    opacity-0 scale-50 translate-y-5
    group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0
  ">
              <FiArrowRight className="text-xl" />
            </button>
          </div>

        ))}

        {/* Right Side: 2 Small Cards */}
        <div className="grid grid-cols-2 gap-6">
          {carddetailsright.map((card, index) => (
            <div
              key={index}
              className="relative rounded-2xl overflow-hidden sm:h-96 h-72 md:h-full group cursor-pointer"
            >
              <img
                src={card.img}
                className="w-full h-full object-cover transition-all duration-300 group-hover:scale-105"
                alt={card.title}
              />

              {/* Text */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-5 flex flex-col justify-end">
                <h1
                  className="
        text-white text-lg md:text-2xl font-semibold
        opacity-0 translate-y-4 
        group-hover:opacity-100 group-hover:translate-y-0 
        transition-all duration-500
      "
                >
                  {card.title}
                </h1>

                <p
                  className="
        text-white/90 text-xs md:text-base
        opacity-0 translate-y-4 delay-100 
        group-hover:opacity-100 group-hover:translate-y-0 
        transition-all duration-500
      "
                >
                  {card.description}
                </p>
              </div>

              {/* Icon Button Animation */}
              <button
                className="
      absolute top-5 right-5 bg-white dark:bg-gray-800 
      text-black dark:text-white p-2 rounded-full shadow-lg
      transition-all duration-500

      opacity-0 scale-50 translate-y-5
      group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0
    "
              >
                <FiArrowRight className="text-lg" />
              </button>
            </div>

          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
