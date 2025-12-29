import { RiHomeFill } from "react-icons/ri";
import { GoArrowRight } from "react-icons/go";
import { FaBed, FaBath, FaExpand } from "react-icons/fa";
import { CardDetailspages } from "../Component/constants/Index";

export default function Propertiespage() {
  return (
    <section className="w-full min-h-screen bg-white dark:bg-black text-black dark:text-white transition-all duration-300">

      {/* Heading */}
      <div className="text-center pt-20 px-4">
        <span className="text-gray-600 dark:text-gray-400 text-lg font-semibold">
          Properties
        </span>
        <h1 className="text-4xl md:text-5xl font-semibold">
          Discover inspiring designed homes.
        </h1>
        <p className="mt-3 text-gray-500 dark:text-gray-400">
          Curated homes where elegance, style, and comfort unite.
        </p>
      </div>

      {/* Properties Grid */}
      <div className="w-full py-12 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 p-8 mx-auto gap-8">

          {CardDetailspages.map((card) => (
            <div
              key={card.id}
              className="bg-white dark:bg-[#0f0f0f] rounded-xl overflow-hidden cursor-pointer border border-gray-300 dark:border-gray-700 hover:shadow-lg hover:shadow-gray-400/40 dark:hover:shadow-white/20 transition-all duration-300"
            >

              {/* Image */}
              <div className="relative">
                <img
                  src={card.image}
                  alt={card.headding}
                  className="w-full h-56 object-cover hover:scale-110 transition-all duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex justify-between items-center">
                  <div className="space-y-2">
                    <h1 className="text-xl font-semibold dark:text-white">
                      {card.headding}
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 text-base">
                      {card.subheadding}
                    </p>
                  </div>

                  <span className="text-green-700 dark:text-green-500 font-semibold px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/40 text-sm">
                    {card.rate}
                  </span>
                </div>

                {/* Features */}
                <div className="flex justify-between items-center mt-6 text-sm pt-4 p-2">
                  {card.features.map((feature, index) => (
                    <div key={index} className="flex flex-col items-center gap-2">
                      <feature.icon size={22} className="text-black dark:text-white" />
                      <span className="text-gray-700 dark:text-gray-400">{feature.label}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
